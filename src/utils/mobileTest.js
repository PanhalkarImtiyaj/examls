// Mobile PDF Test Utility
// Use this to test mobile PDF functionality

export const testMobilePDF = () => {
  console.log('Testing mobile PDF functionality...');
  
  // Detect mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;
  
  console.log('Mobile detected:', isMobile);
  console.log('User agent:', navigator.userAgent);
  console.log('Window width:', window.innerWidth);
  
  // Test blob creation
  try {
    const testData = 'data:application/pdf;base64,JVBERi0xLjMKJcTl8uXrp/Og0MTGCjQgMCBvYmoKPDwKL0xlbmd0aCA0MTEK';
    const base64Data = testData.split(',')[1];
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    
    console.log('✅ Blob creation successful:', blobUrl);
    
    // Test download functionality
    if (isMobile) {
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'test.pdf';
      console.log('✅ Download link created successfully');
      
      // Clean up
      URL.revokeObjectURL(blobUrl);
    }
    
    return true;
  } catch (error) {
    console.error('❌ Mobile PDF test failed:', error);
    return false;
  }
};

// Call this function in browser console to test
// testMobilePDF();
