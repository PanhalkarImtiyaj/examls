import React, { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/config';
import { Link, useNavigate } from 'react-router-dom';
import { usePurchase } from '../context/PurchaseContext';
import PurchaseModal from './PurchaseModal';

const Signup = () => {
  const navigate = useNavigate();
  const { completePurchase } = usePurchase();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [pendingUser, setPendingUser] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );
      
      // Update user profile with name
      await updateProfile(userCredential.user, {
        displayName: formData.name
      });

      console.log('User created successfully:', userCredential.user);
      
      // Store user temporarily and show purchase modal
      setPendingUser(userCredential.user);
      setShowPurchaseModal(true);
      
    } catch (error) {
      console.error('Signup error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchaseComplete = () => {
    setShowPurchaseModal(false);
    if (pendingUser) {
      // Complete the purchase and redirect to categories
      completePurchase();
      setPendingUser(null);
      navigate('/categories');
    }
  };

  const handlePurchaseCancel = () => {
    setShowPurchaseModal(false);
    if (pendingUser) {
      // User cancels payment - redirect back to signup
      // Sign out the user since they didn't complete payment
      auth.signOut();
      setPendingUser(null);
      setError('Payment is required to access TET Exam Portal. Please complete your purchase to continue.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join TET Exam Portal with premium access to all study materials and tests</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="Enter your password"
              minLength="6"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              placeholder="Confirm your password"
              minLength="6"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="auth-btn signup-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <i className='bx bx-loader-alt bx-spin'></i>
                Creating Account...
              </>
            ) : (
              <>
                <i className='bx bx-user-plus'></i>
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="auth-link">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Purchase Modal for Payment */}
      {showPurchaseModal && (
        <PurchaseModal 
          onClose={handlePurchaseCancel}
          onPurchaseComplete={handlePurchaseComplete}
        />
      )}
    </div>
  );
};

export default Signup;
