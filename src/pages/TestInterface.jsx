import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { testCategories as fallbackCategories, questionBank as fallbackQuestions } from '../data/questions'
import { useTest } from '../context/TestContext'
import { useAuth } from '../context/AuthContext'
import { ref, onValue } from 'firebase/database'
import { database } from '../firebase/config'

const TestInterface = () => {
  const { category } = useParams()
  const navigate = useNavigate()
  const { markTestCompleted } = useTest()
  const { user } = useAuth()
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [isTestStarted, setIsTestStarted] = useState(false)
  const [isTestCompleted, setIsTestCompleted] = useState(false)
  const [testCategories, setTestCategories] = useState(fallbackCategories)
  const [questionBank, setQuestionBank] = useState(fallbackQuestions)
  const [loading, setLoading] = useState(true)

  const categoryData = testCategories.find(cat => cat.id === category)
  const questions = questionBank[category] || []

  // Fetch test data from Firebase
  useEffect(() => {
    const fetchTestData = async () => {
      try {
        // Fetch test categories
        const testsRef = ref(database, 'testCategories')
        onValue(testsRef, (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.val()
            const categoriesArray = []
            
            Object.keys(data).forEach(categoryKey => {
              const categoryData = data[categoryKey]
              const testEntries = Object.values(categoryData)
              const latestTest = testEntries[testEntries.length - 1]
              
              if (latestTest) {
                categoriesArray.push({
                  id: latestTest.id || categoryKey,
                  name: latestTest.name,
                  description: latestTest.description,
                  icon: latestTest.icon || 'bx-graduation',
                  totalQuestions: latestTest.totalQuestions || latestTest.questions?.length || 0,
                  timeLimit: latestTest.timeLimit || 0,
                  difficulty: latestTest.difficulty || 'Medium'
                })
              }
            })
            
            if (categoriesArray.length > 0) {
              setTestCategories(categoriesArray)
            }
          }
        })

        // Fetch question bank
        const questionsRef = ref(database, 'questionBank')
        onValue(questionsRef, (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.val()
            const questionBankData = {}
            
            Object.keys(data).forEach(categoryKey => {
              const categoryQuestions = data[categoryKey]
              const questionEntries = Object.values(categoryQuestions)
              const latestQuestions = questionEntries[questionEntries.length - 1]
              
              if (latestQuestions && Array.isArray(latestQuestions)) {
                questionBankData[categoryKey] = latestQuestions
              }
            })
            
            if (Object.keys(questionBankData).length > 0) {
              setQuestionBank(questionBankData)
            }
          }
          setLoading(false)
        })
      } catch (error) {
        console.error('Error fetching test data:', error)
        setLoading(false)
      }
    }

    fetchTestData()
  }, [])

  // Debug logging
  useEffect(() => {
    console.log('TestInterface loaded:', { 
      category, 
      categoryData, 
      questionsCount: questions.length,
      loading
    });
  }, [category, categoryData, questions, loading]);

  useEffect(() => {
    if (categoryData && isTestStarted) {
      if (categoryData.timeLimit > 0) {
        setTimeLeft(categoryData.timeLimit * 60) // Convert minutes to seconds
        console.log('Timer set for:', categoryData.timeLimit, 'minutes');
      } else {
        console.log('No time limit set for this test');
      }
    }
  }, [categoryData, isTestStarted])

  useEffect(() => {
    let timer
    if (isTestStarted && timeLeft > 0 && !isTestCompleted) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmitTest()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [isTestStarted, timeLeft, isTestCompleted])

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleStartTest = () => {
    setIsTestStarted(true)
  }

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleQuestionJump = (index) => {
    setCurrentQuestionIndex(index)
  }


  const handleSubmitTest = () => {
    setIsTestCompleted(true)
    
    // Calculate results
    let correctAnswers = 0
    let totalQuestions = questions.length
    
    questions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correctAnswers++
      }
    })

    const results = {
      category: categoryData.name,
      totalQuestions,
      correctAnswers,
      incorrectAnswers: totalQuestions - correctAnswers,
      score: Math.round((correctAnswers / totalQuestions) * 100),
      timeSpent: categoryData.timeLimit > 0 ? (categoryData.timeLimit * 60) - timeLeft : 0,
      answers,
      questions
    }

    // Store results in localStorage
    localStorage.setItem('testResults', JSON.stringify(results))
    
    // Mark test as completed in context
    markTestCompleted(results)
    
    // Reset share status for new test
    localStorage.removeItem('hasSharedResults')
    
    // Navigate to results page
    navigate('/results')
  }

  // Remove login requirement for tests - users can take tests without logging in

  if (!categoryData) {
    return (
      <div className="test-interface">
        <div className="container">
          <div className="error-message">
            <h2>Test Not Found</h2>
            <p>The requested test category does not exist.</p>
            <button onClick={() => navigate('/categories')} className="btn btn-primary">
              Back to Categories
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="test-interface">
        <div className="container">
          <div className="error-message">
            <h2>No Questions Available</h2>
            <p>This test category doesn't have any questions yet.</p>
            <button onClick={() => navigate('/categories')} className="btn btn-primary">
              Back to Categories
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!isTestStarted) {
    return (
      <div className="test-interface">
        <div className="container">
          <div className="test-instructions">
            <div className="instruction-card">
              <h1>{categoryData.name}</h1>
              <p className="test-description">{categoryData.description}</p>
              
              <div className="test-details">
                <div className="detail-item">
                  <strong>Total Questions:</strong> {questions.length}
                </div>
                {categoryData.timeLimit > 0 && (
                  <div className="detail-item">
                    <strong>Time Limit:</strong> {categoryData.timeLimit} minutes
                  </div>
                )}
                <div className="detail-item">
                  <strong>Difficulty:</strong> {categoryData.difficulty}
                </div>
              </div>

              <div className="instructions">
                <h3>Instructions:</h3>
                <ul>
                  <li>Read each question carefully before selecting an answer</li>
                  <li>You can navigate between questions using the navigation panel</li>
                  {categoryData.timeLimit > 0 && (
                    <li>Submit the test before time runs out</li>
                  )}
                  <li>You cannot change answers after submission</li>
                </ul>
              </div>

              <button className="btn btn-primary btn-large" onClick={handleStartTest}>
                Start Test
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const answeredCount = Object.keys(answers).length

  return (
    <div className="test-interface">
      <div className="container">
        {/* Test Header */}
        <div className="test-header">
          <div className="test-info">
            <h2>{categoryData.name}</h2>
            <span className="question-counter">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
          </div>
          {categoryData.timeLimit > 0 && (
            <div className="test-timer">
              <i className='bx bx-time' style={{fontSize: '20px'}}></i>
              <span className={`timer ${timeLeft < 300 ? 'timer-warning' : ''}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          )}
        </div>

        <div className="test-content">
          {/* Question Panel */}
          <div className="question-panel">
            <div className="question-header">
              <div className="question-number">
                Question {currentQuestionIndex + 1}
              </div>
            </div>

            <div className="question-text">
              {currentQuestion.question}
            </div>

            <div className="options">
              {currentQuestion.options.map((option, index) => (
                <label key={index} className="option">
                  <input
                    type="radio"
                    name={`question-${currentQuestion.id}`}
                    value={index}
                    checked={answers[currentQuestion.id] === index}
                    onChange={() => handleAnswerSelect(currentQuestion.id, index)}
                  />
                  <span className="option-text">{option}</span>
                </label>
              ))}
            </div>

            <div className="question-navigation">
              <button
                className="btn btn-secondary"
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
              >
                <i className='bx bx-chevron-left' style={{fontSize: '16px'}}></i>
                Previous
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex === questions.length - 1}
              >
                Next
                <i className='bx bx-chevron-right' style={{fontSize: '16px'}}></i>
              </button>
              <button
                className="btn btn-primary"
                onClick={handleSubmitTest}
              >
                <i className='bx bx-check-circle' style={{fontSize: '16px'}}></i>
                Submit Test
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestInterface
