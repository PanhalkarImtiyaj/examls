import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTest } from '../context/TestContext'
import { useAuth } from '../context/AuthContext'
import Login from '../components/Login'

const Results = () => {
  const { resetTestState } = useTest()
  const { user } = useAuth()
  const [results, setResults] = useState(null)
  const [hasShared, setHasShared] = useState(false)
  const [shareCount, setShareCount] = useState(0)
  const [showShareGate, setShowShareGate] = useState(true)
  const [showLoginForTest, setShowLoginForTest] = useState(false)

  const handleTakeAnotherTest = (e) => {
    e.preventDefault()
    console.log('Take Another Test clicked, user:', user)
    console.log('Current showLoginForTest state:', showLoginForTest)
    if (!user) {
      console.log('No user found, showing login modal')
      setShowLoginForTest(true)
      console.log('setShowLoginForTest(true) called')
      return
    }
    console.log('User found, redirecting to categories')
    resetTestState()
    // Navigate to categories if user is logged in
    window.location.href = '/categories'
  }

  const handleLoginSuccess = (user) => {
    console.log('Login successful:', user)
    setShowLoginForTest(false)
    resetTestState()
    window.location.href = '/categories'
  }

  useEffect(() => {
    const storedResults = localStorage.getItem('testResults')
    if (storedResults) {
      setResults(JSON.parse(storedResults))
    }
    
    // Check if user has already shared
    const sharedStatus = localStorage.getItem('hasSharedResults')
    if (sharedStatus === 'true') {
      setHasShared(true)
      setShowShareGate(false)
    }
  }, [])

  const handleWhatsAppShare = () => {
    if (!results) return
    
    const shareText = `🎯 I took the ${results.category} test on TET Exam Portal!

🚀 You should also try TET exam preparation: ${window.location.origin}

#TETExam #TeacherEligibilityTest #Teaching #Education`
    
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`
    window.open(whatsappUrl, '_blank')
    
    // Increment share count
    const newCount = shareCount + 1
    setShareCount(newCount)
    
    // Check if user has shared to 5 people
    if (newCount >= 5) {
      setHasShared(true)
      setShowShareGate(false)
      localStorage.setItem('hasSharedResults', 'true')
    }
  }


  if (!results) {
    return (
      <div className="results">
        <div className="container">
          <div className="no-results">
            <h2>No Results Found</h2>
            <p>You haven't taken any tests yet.</p>
            <Link to="/categories" className="btn btn-primary">
              Take a Test
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'score-excellent'
    if (score >= 60) return 'score-good'
    if (score >= 40) return 'score-average'
    return 'score-poor'
  }

  const getPerformanceMessage = (score) => {
    if (score >= 80) return 'Excellent! Outstanding performance!'
    if (score >= 60) return 'Good job! You did well!'
    if (score >= 40) return 'Average performance. Keep practicing!'
    return 'Needs improvement. Don\'t give up!'
  }

  // Show share gate if user hasn't shared yet
  if (showShareGate && !hasShared) {
    return (
      <div className="results">
        <div className="container">
          <div className="share-gate">
            <div className="share-gate-card">
              <div className="share-gate-header">
                <i className='bx bx-share-alt' style={{fontSize: '48px', color: '#25D366'}}></i>
                <h1>Share to View Results!</h1>
                <p>Share your TET exam results with 5 people on WhatsApp to view your detailed results</p>
              </div>
              
              <div className="share-progress">
                <div className="progress-info">
                  <span>Share Progress: {shareCount}/5</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{width: `${(shareCount/5) * 100}%`}}
                    ></div>
                  </div>
                </div>
              </div>


              <div className="share-actions">
                <button 
                  className="btn btn-whatsapp"
                  onClick={handleWhatsAppShare}
                >
                  <i className='bx bxl-whatsapp' style={{fontSize: '20px'}}></i>
                  Share on WhatsApp ({5 - shareCount} remaining)
                </button>
                
              </div>

              <div className="share-benefits">
                <h4>Benefits of Sharing:</h4>
                <ul>
                  <li>✅ View your results instantly</li>
                  <li>✅ Motivate friends to take the test</li>
                  <li>✅ Practice together for better results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="results">
      <div className="container">
        {/* Results Header */}
        <div className="results-header">
          <div className="results-title">
            <i className='bx bx-trophy trophy-icon' style={{fontSize: '32px'}}></i>
            <h1>Test Results</h1>
          </div>
          <p className="category-name">{results.category}</p>
        </div>

        {/* Score Card */}
        <div className="score-card">
          <div className={`score-circle ${getScoreColor(results.score)}`}>
            <div className="score-value">{results.score}%</div>
            <div className="score-label">Score</div>
          </div>
          <div className="performance-message">
            {getPerformanceMessage(results.score)}
          </div>
        </div>

        {/* Results Summary */}
        <div className="results-summary">
          <div className="summary-grid">
            <div className="summary-item">
              <i className='bx bx-file-blank summary-icon' style={{fontSize: '24px'}}></i>
              <div className="summary-content">
                <div className="summary-value">{results.totalQuestions}</div>
                <div className="summary-label">Total Questions</div>
              </div>
            </div>
            
            <div className="summary-item">
              <i className='bx bx-check-circle summary-icon correct' style={{fontSize: '24px'}}></i>
              <div className="summary-content">
                <div className="summary-value">{results.correctAnswers}</div>
                <div className="summary-label">Correct Answers</div>
              </div>
            </div>
            
            <div className="summary-item">
              <i className='bx bx-x-circle summary-icon incorrect' style={{fontSize: '24px'}}></i>
              <div className="summary-content">
                <div className="summary-value">{results.incorrectAnswers}</div>
                <div className="summary-label">Incorrect Answers</div>
              </div>
            </div>
            
            {results.timeSpent > 0 && (
              <div className="summary-item">
                <i className='bx bx-time summary-icon' style={{fontSize: '24px'}}></i>
                <div className="summary-content">
                  <div className="summary-value">{formatTime(results.timeSpent)}</div>
                  <div className="summary-label">Time Spent</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="results-actions">
          <button className="btn btn-primary" onClick={handleTakeAnotherTest}>
            <i className='bx bx-refresh' style={{fontSize: '16px'}}></i>
            Take Another Test
          </button>
        </div>

        {/* Performance Tips */}
        <div className="performance-tips">
          <div className="tips-header">
            <i className='bx bx-bulb' style={{fontSize: '32px', color: '#f59e0b'}}></i>
            <h3>Tips for TET Exam Success</h3>
            <p>Improve your teaching career preparation with these expert strategies</p>
          </div>
          
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">
                <i className='bx bx-calendar-check' style={{fontSize: '24px', color: '#10b981'}}></i>
              </div>
              <div className="tip-content">
                <h4>Daily Practice Routine</h4>
                <p>Dedicate 30-45 minutes daily to TET preparation. Consistent practice builds confidence and improves retention of educational concepts.</p>
                <ul>
                  <li>Set a fixed study schedule</li>
                  <li>Focus on different topics each day</li>
                  <li>Take mock tests weekly</li>
                </ul>
              </div>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">
                <i className='bx bx-book-reader' style={{fontSize: '24px', color: '#3b82f6'}}></i>
              </div>
              <div className="tip-content">
                <h4>Study Educational Psychology</h4>
                <p>Master key theories by Piaget, Vygotsky, and Gardner. Understanding child development is crucial for TET success.</p>
                <ul>
                  <li>Learn cognitive development stages</li>
                  <li>Understand learning theories</li>
                  <li>Practice teaching methodologies</li>
                </ul>
              </div>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">
                <i className='bx bx-group' style={{fontSize: '24px', color: '#8b5cf6'}}></i>
              </div>
              <div className="tip-content">
                <h4>Know Education Policies</h4>
                <p>Stay updated with RTE Act 2009, NEP 2020, and NCERT guidelines. Policy knowledge is essential for modern teaching.</p>
                <ul>
                  <li>Study RTE Act provisions</li>
                  <li>Understand NEP 2020 changes</li>
                  <li>Learn about inclusive education</li>
                </ul>
              </div>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">
                <i className='bx bx-target-lock' style={{fontSize: '24px', color: '#ef4444'}}></i>
              </div>
              <div className="tip-content">
                <h4>Focus on Teaching Methods</h4>
                <p>Practice different teaching approaches like activity-based learning, scaffolding, and child-centered education.</p>
                <ul>
                  <li>Learn classroom management</li>
                  <li>Practice assessment techniques</li>
                  <li>Understand learning disabilities</li>
                </ul>
              </div>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">
                <i className='bx bx-brain' style={{fontSize: '24px', color: '#f59e0b'}}></i>
              </div>
              <div className="tip-content">
                <h4>Develop Critical Thinking</h4>
                <p>TET questions test your analytical skills. Practice reasoning and problem-solving in educational contexts.</p>
                <ul>
                  <li>Analyze case studies</li>
                  <li>Practice scenario-based questions</li>
                  <li>Develop logical reasoning</li>
                </ul>
              </div>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">
                <i className='bx bx-refresh' style={{fontSize: '24px', color: '#06b6d4'}}></i>
              </div>
              <div className="tip-content">
                <h4>Regular Self-Assessment</h4>
                <p>Take practice tests frequently to identify weak areas and track your progress in TET preparation.</p>
                <ul>
                  <li>Take weekly mock tests</li>
                  <li>Analyze your mistakes</li>
                  <li>Focus on improvement areas</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="tips-footer">
            <div className="motivational-quote">
              <i className='bx bx-quote-alt-left' style={{fontSize: '24px', color: '#6b7280'}}></i>
              <p>"Teaching is the profession that creates all other professions. Prepare well, teach better!"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal for Take Another Test */}
      {console.log('Rendering modal check, showLoginForTest:', showLoginForTest)}
      {showLoginForTest && (
        <div className="login-modal-overlay">
          {console.log('Modal is rendering!')}
          <div className="login-modal">
            <button 
              className="close-modal-btn"
              onClick={() => {
                console.log('Close button clicked')
                setShowLoginForTest(false)
              }}
            >
              <i className='bx bx-x' style={{fontSize: '24px'}}></i>
            </button>
            <Login onLogin={handleLoginSuccess} />
          </div>
        </div>
      )}
    </div>
  )
}

export default Results
