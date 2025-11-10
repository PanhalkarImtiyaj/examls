import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTest } from '../context/TestContext'
import { useAuth } from '../context/AuthContext'
import { usePurchase } from '../context/PurchaseContext'

const Header = () => {
  const location = useLocation()
  const { hasCompletedTest } = useTest()
  const { user, logout } = useAuth()
  const { hasPurchased } = usePurchase()

  const handleResultsClick = (e) => {
    if (!hasCompletedTest) {
      e.preventDefault()
      alert('Please start and complete a test first to view results!')
      return false
    }
  }

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      await logout()
    }
  }

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <i className='bx bx-graduation' style={{fontSize: '32px'}}></i>
          <span>TET Exam Portal</span>
        </Link>
        
        <nav className="nav">
          
          <Link
            to="/results"
            className={`nav-link ${location.pathname === '/results' ? 'active' : ''} ${!hasCompletedTest ? 'disabled' : ''}`}
            onClick={handleResultsClick}
          >
            <i className='bx bx-trophy' style={{fontSize: '20px'}}></i>
            <span>Results</span>
          </Link>

          {user ? (
            <div className="user-menu">
              <div className="user-info">
                <i className='bx bx-user-circle' style={{fontSize: '20px'}}></i>
                <div className="user-details">
                  <span className="user-email">{user?.email}</span>
                  <span className={`user-status ${hasPurchased ? 'premium' : 'free'}`}>
                    {hasPurchased ? (
                      <>
                        <i className='bx bx-check-circle' style={{fontSize: '12px'}}></i>
                        Premium
                      </>
                    ) : (
                      <>
                        <i className='bx bx-lock-alt' style={{fontSize: '12px'}}></i>
                        Free Account
                      </>
                    )}
                  </span>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="logout-btn"
                title="Logout"
              >
                <i className='bx bx-log-out' style={{fontSize: '20px'}}></i>
              </button>
            </div>
          ) : (
            <div className="auth-menu">
              <Link
                to="/login"
                className={`nav-link auth-link ${location.pathname === '/login' ? 'active' : ''}`}
              >
                <i className='bx bx-log-in' style={{fontSize: '20px'}}></i>
                <span>Login</span>
              </Link>
              <Link
                to="/signup"
                className={`nav-link auth-link signup-btn ${location.pathname === '/signup' ? 'active' : ''}`}
              >
                <i className='bx bx-user-plus' style={{fontSize: '20px'}}></i>
                <span>Sign Up</span>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
