import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { TestProvider } from './context/TestContext'
import { PurchaseProvider, usePurchase } from './context/PurchaseContext'
import { auth } from './firebase/config'
import PurchaseModal from './components/PurchaseModal'
import Header from './components/Header'
import Login from './components/Login'
import Signup from './components/Signup'
import TestCategories from './pages/TestCategories'
import TestInterface from './pages/TestInterface'
import Results from './pages/Results'
import './App.css'

function AppContent() {
  const { user } = useAuth()
  const { hasPurchased, checkPurchaseStatus, showPurchaseFlow } = usePurchase()
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)

  useEffect(() => {
    if (user) {
      // Just check status without causing re-renders
      const status = checkPurchaseStatus();
      console.log('User purchase status:', status);
    }
  }, [user])

  const handleShowPurchaseModal = () => {
    setShowPurchaseModal(true)
  }

  const handlePurchaseComplete = () => {
    setShowPurchaseModal(false)
    // Redirect to categories page after purchase to show unlocked content
    window.location.href = '/categories'
  }

  const handlePurchaseCancel = () => {
    setShowPurchaseModal(false)
    // Redirect to categories page to show locked courses
    window.location.href = '/categories'
  }

  // Check if user needs to purchase before accessing content
  const requiresPayment = user && !hasPurchased;

  if (requiresPayment) {
    return (
      <div className="App">
        <Header />
        <main className="main-content">
          <div className="payment-required-container">
            <div className="payment-required-card">
              <div className="payment-header">
                <i className='bx bx-lock-alt' style={{fontSize: '48px', color: '#f59e0b'}}></i>
                <h2>Payment Required</h2>
                <p>Complete your purchase to access TET Exam Portal content</p>
              </div>
              <div className="payment-actions">
                <button 
                  className="btn btn-primary"
                  onClick={handleShowPurchaseModal}
                >
                  <i className='bx bx-credit-card'></i>
                  Complete Purchase
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => auth.signOut()}
                >
                  <i className='bx bx-log-out'></i>
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </main>
        
        {/* Purchase Modal */}
        {showPurchaseModal && (
          <PurchaseModal 
            onClose={handlePurchaseCancel}
            onPurchaseComplete={handlePurchaseComplete}
          />
        )}
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<TestCategories />} />
          <Route path="/categories" element={<TestCategories />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/test/:category" element={<TestInterface />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <PurchaseProvider>
        <TestProvider>
          <Router>
            <AppContent />
          </Router>
        </TestProvider>
      </PurchaseProvider>
    </AuthProvider>
  )
}

export default App
