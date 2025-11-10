import React, { createContext, useContext, useState, useEffect } from 'react';

const PurchaseContext = createContext();

export const usePurchase = () => {
  const context = useContext(PurchaseContext);
  if (!context) {
    throw new Error('usePurchase must be used within a PurchaseProvider');
  }
  return context;
};

export const PurchaseProvider = ({ children }) => {
  const [hasPurchased, setHasPurchased] = useState(true); // Always true - no purchase required
  const [purchaseData, setPurchaseData] = useState({
    plan: 'free',
    planData: { name: 'Free Access', price: '₹0' },
    purchaseDate: new Date().toISOString(),
    status: 'active'
  });
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Load purchase status on component mount - only once
  useEffect(() => {
    if (!initialized) {
      initializePurchaseStatus();
      setInitialized(true);
    }
  }, [initialized]);

  const initializePurchaseStatus = () => {
    // Always set as purchased - no restrictions
    setHasPurchased(true);
    
    const data = localStorage.getItem('purchaseData');
    if (data) {
      try {
        setPurchaseData(JSON.parse(data));
      } catch (error) {
        console.error('Error parsing purchase data:', error);
        // Use default data if parsing fails
        setPurchaseData({
          plan: 'free',
          planData: { name: 'Free Access', price: '₹0' },
          purchaseDate: new Date().toISOString(),
          status: 'active'
        });
      }
    }
  };

  const completePurchase = (purchaseInfo) => {
    setHasPurchased(true);
    setPurchaseData(purchaseInfo);
    setShowPurchaseModal(false);
    // Store in localStorage for persistence
    localStorage.setItem('userPurchased', 'true');
    localStorage.setItem('purchaseData', JSON.stringify(purchaseInfo));
  };

  const showPurchaseFlow = () => {
    setShowPurchaseModal(true);
  };

  const hidePurchaseFlow = () => {
    setShowPurchaseModal(false);
  };

  // Simplified checkPurchaseStatus that doesn't cause re-renders
  const checkPurchaseStatus = () => {
    // Just return current status, don't update state
    return hasPurchased;
  };

  const resetPurchase = () => {
    setHasPurchased(false);
    setPurchaseData(null);
    localStorage.removeItem('userPurchased');
    localStorage.removeItem('purchaseData');
  };

  const value = {
    hasPurchased,
    purchaseData,
    showPurchaseModal,
    completePurchase,
    showPurchaseFlow,
    hidePurchaseFlow,
    checkPurchaseStatus,
    resetPurchase
  };

  return (
    <PurchaseContext.Provider value={value}>
      {children}
    </PurchaseContext.Provider>
  );
};

export default PurchaseContext;
