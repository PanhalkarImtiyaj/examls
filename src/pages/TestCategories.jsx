import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { usePurchase } from '../context/PurchaseContext'
import { testCategories as fallbackCategories } from '../data/questions'
import StudyMaterials from '../components/StudyMaterials'
import { ref, onValue } from 'firebase/database'
import { database } from '../firebase/config'

const TestCategories = () => {
  const { user } = useAuth()
  const { hasPurchased } = usePurchase()
  const [testCategories, setTestCategories] = useState(fallbackCategories)
  const [loading, setLoading] = useState(true)

  // Fetch test categories from Firebase
  useEffect(() => {
    const testsRef = ref(database, 'testCategories')
    const unsubscribe = onValue(testsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val()
        const categoriesArray = []
        
        // Process Firebase data structure
        Object.keys(data).forEach(categoryKey => {
          const categoryData = data[categoryKey]
          // Each category might have multiple test entries, get the latest one
          const testEntries = Object.values(categoryData)
          const latestTest = testEntries[testEntries.length - 1] // Get the most recent entry
          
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
      setLoading(false)
    }, (error) => {
      console.error('Error fetching test categories:', error)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'difficulty-easy'
      case 'Medium': return 'difficulty-medium'
      case 'Hard': return 'difficulty-hard'
      default: return 'difficulty-medium'
    }
  }


  return (
    <div className="test-categories">
      <div className="container">
        <div className="page-header">
          <h1>Teacher Eligibility Test</h1>
          <p>TET Exam - Start your teaching career preparation</p>
        </div>

        {/* Dynamic Study Materials from Firebase */}
        {user && <StudyMaterials />}

        {loading ? (
          <div className="loading-state">
            <i className='bx bx-loader-alt bx-spin' style={{fontSize: '3rem', color: '#3b82f6'}}></i>
            <h3>Loading Tests...</h3>
            <p>Fetching test categories from Firebase</p>
          </div>
        ) : (
          <div className="categories-grid">
            {testCategories.map((category) => (
            <div key={category.id} className="category-card">
              
              <div className="category-header">
                <div className="category-icon">
                  <i className={`bx ${category.icon || 'bx-book-reader'}`}></i>
                </div>
                <div className="category-info">
                  <h3 className="category-name">
                    {category.name}
                  </h3>
                  <span className={`difficulty-badge ${getDifficultyColor(category.difficulty)}`}>
                    {category.difficulty}
                  </span>
                </div>
              </div>
              
              <p className="category-description">
                {category.description}
              </p>
              
              <div className="category-stats">
                <div className="stat">
                  <i className='bx bx-file-blank' style={{fontSize: '16px'}}></i>
                  <span>{category.totalQuestions} Questions</span>
                </div>
                <div className="stat">
                  <i className='bx bx-time' style={{fontSize: '16px'}}></i>
                  <span>{category.timeLimit} Minutes</span>
                </div>
                <div className="stat">
                  <i className='bx bx-bar-chart-alt-2' style={{fontSize: '16px'}}></i>
                  <span>{category.difficulty} Level</span>
                </div>
              </div>
              
              <div className="category-actions">
                <Link 
                  to={`/test/${category.id}`} 
                  className="btn btn-primary btn-full"
                >
                  <i className='bx bx-play-circle' style={{fontSize: '16px'}}></i>
                  Start Test
                </Link>
              </div>
            </div>
          ))}
          </div>
        )}

        <div className="categories-info">
          <div className="info-card">
            <h3>Test Instructions</h3>
            <ul>
              <li>Each test has a specific time limit</li>
              <li>Questions are multiple choice with 4 options</li>
              <li>You can review and change answers before submitting</li>
              <li>Detailed explanations provided after completion</li>
              <li>Results are available immediately after submission</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  )
}

export default TestCategories
