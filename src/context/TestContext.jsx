import React, { createContext, useContext, useState } from 'react';

const TestContext = createContext();

export const useTest = () => {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error('useTest must be used within a TestProvider');
  }
  return context;
};

export const TestProvider = ({ children }) => {
  const [hasCompletedTest, setHasCompletedTest] = useState(false);
  const [testResults, setTestResults] = useState(null);

  const markTestCompleted = (results) => {
    setHasCompletedTest(true);
    setTestResults(results);
  };

  const resetTestState = () => {
    setHasCompletedTest(false);
    setTestResults(null);
  };

  const value = {
    hasCompletedTest,
    testResults,
    markTestCompleted,
    resetTestState
  };

  return (
    <TestContext.Provider value={value}>
      {children}
    </TestContext.Provider>
  );
};

export default TestContext;
