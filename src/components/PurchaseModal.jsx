import React, { useState } from 'react';
import { usePurchase } from '../context/PurchaseContext';
import { useAuth } from '../context/AuthContext';

const PurchaseModal = ({ onClose, onPurchaseComplete }) => {
  const { completePurchase } = usePurchase();
  const { logout } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '₹299',
      duration: '1 Month',
      features: [
        'Access to 5 test categories',
        'Basic performance analytics',
        'Email support',
        'Mobile app access'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: '₹599',
      duration: '3 Months',
      features: [
        'Access to all test categories',
        'Advanced performance analytics',
        'Detailed explanations',
        'Priority support',
        'Mobile app access',
        'Progress tracking'
      ],
      popular: true
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      price: '₹999',
      duration: '6 Months',
      features: [
        'Everything in Premium',
        'Unlimited practice tests',
        'Personal mentor support',
        'Study materials PDF',
        'Live doubt sessions',
        'Certificate of completion'
      ]
    }
  ];

  const handlePurchase = async () => {
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const purchaseInfo = {
        plan: selectedPlan,
        planData: plans.find(p => p.id === selectedPlan),
        purchaseDate: new Date().toISOString(),
        transactionId: 'TXN' + Date.now(),
        status: 'completed'
      };
      
      completePurchase(purchaseInfo);
      setLoading(false);
      
      if (onPurchaseComplete) {
        onPurchaseComplete();
      }
    }, 2000);
  };

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel? You will be logged out and need to register again.')) {
      await logout();
      if (onClose) {
        onClose();
      }
    }
  };

  return (
    <div className="purchase-modal-overlay">
      <div className="purchase-modal">
        <div className="purchase-header">
          <h2>Complete Your Registration</h2>
          <p>Choose a plan to access TET Exam Portal</p>
          <div className="purchase-notice">
            <i className='bx bx-info-circle' style={{fontSize: '20px', color: '#f59e0b'}}></i>
            <span>Purchase is mandatory to complete registration</span>
          </div>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`plan-card ${selectedPlan === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="duration">/{plan.duration}</span>
                </div>
              </div>

              <div className="plan-features">
                {plan.features.map((feature, index) => (
                  <div key={index} className="feature">
                    <i className='bx bx-check' style={{fontSize: '16px', color: '#10b981'}}></i>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="plan-radio">
                <input 
                  type="radio" 
                  name="plan" 
                  value={plan.id}
                  checked={selectedPlan === plan.id}
                  onChange={() => setSelectedPlan(plan.id)}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="purchase-actions">
          <button 
            className="btn btn-secondary" 
            onClick={handleCancel}
            disabled={loading}
          >
            Skip for Now
          </button>
          
          <button 
            className="btn btn-primary btn-purchase" 
            onClick={handlePurchase}
            disabled={loading}
          >
            {loading ? (
              <>
                <i className='bx bx-loader-alt bx-spin' style={{fontSize: '16px'}}></i>
                Processing...
              </>
            ) : (
              <>
                <i className='bx bx-credit-card' style={{fontSize: '16px'}}></i>
                Buy {plans.find(p => p.id === selectedPlan)?.price}
              </>
            )}
          </button>
        </div>

        <div className="purchase-footer">
          <div className="security-info">
            <i className='bx bx-shield-check' style={{fontSize: '16px', color: '#10b981'}}></i>
            <span>Secure payment powered by Razorpay</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseModal;
