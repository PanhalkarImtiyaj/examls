// PDF Viewer Utility - Multiple fallback methods for different browsers

/**
 * Detect if user is on mobile device
 */
const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
         window.innerWidth <= 768;
};

/**
 * Open PDF with multiple fallback methods optimized for mobile
 * @param {Object} pdf - PDF object with pdfData, title, etc.
 */
export const openPDFViewer = (pdf) => {
  console.log('Opening PDF with fallback methods:', pdf.title);
  console.log('Mobile device detected:', isMobileDevice());
  
  if (!pdf.pdfData) {
    alert('PDF data not available!');
    return false;
  }

  // Check if PDF data is valid base64
  if (!pdf.pdfData.startsWith('data:application/pdf;base64,')) {
    console.error('Invalid PDF data format');
    alert('Invalid PDF data format!');
    return false;
  }

  // Method 1: Mobile-first approach - Skip iframe for mobile browsers
  const isMobile = isMobileDevice();
  
  if (isMobile) {
    console.log('Mobile device detected - using mobile-optimized approach...');
    
    try {
      // Convert base64 to blob for mobile
      const base64Data = pdf.pdfData.split(',')[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      
      console.log('Mobile blob URL created:', blobUrl);
      
      // Show mobile options immediately
      const mobileChoice = confirm(
        `📱 Mobile PDF Options for "${pdf.title}":\n\n` +
        `✅ OK = Try to open in browser\n` +
        `📥 Cancel = Download PDF file\n\n` +
        `Note: Mobile browsers may not display PDFs properly`
      );
      
      if (mobileChoice) {
        // Try to open in mobile browser
        const mobileWindow = window.open(blobUrl, '_blank');
        if (mobileWindow) {
          console.log('PDF opened in mobile browser');
          setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);
          return true;
        } else {
          // Popup blocked, try current tab
          window.location.href = blobUrl;
          return true;
        }
      } else {
        // Download the PDF
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${pdf.title}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        
        alert(`📥 PDF "${pdf.title}" downloaded!\n\nCheck Downloads folder and open with PDF reader app.`);
        return true;
      }
    } catch (mobileError) {
      console.log('Mobile method failed:', mobileError);
    }
  }
  
  // Method 2: Desktop blob method with iframe viewer
  try {
    console.log('Trying desktop blob method...');
    
    // Convert base64 to blob
    const base64Data = pdf.pdfData.split(',')[1];
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    
    console.log('Desktop blob URL created:', blobUrl);
    
    // Create custom PDF viewer window for desktop
    const pdfWindow = window.open('', '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes');
    
    pdfWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${pdf.title} - TET Study Material</title>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: Arial, sans-serif; 
              background: #f5f5f5;
              overflow: hidden;
              -webkit-overflow-scrolling: touch;
            }
            .header { 
              background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
              color: white; 
              padding: 0.75rem; 
              text-align: center;
              box-shadow: 0 2px 4px rgba(0,0,0,0.1);
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              z-index: 1000;
            }
            .header h3 { 
              margin: 0; 
              font-size: 1rem; 
              line-height: 1.2;
            }
            .header small { 
              opacity: 0.9; 
              font-size: 0.8rem; 
              display: block;
              margin-top: 0.25rem;
            }
            .pdf-container { 
              width: 100%; 
              height: 100vh; 
              padding-top: 60px;
              background: white;
              position: relative;
            }
            .pdf-frame { 
              width: 100%; 
              height: 100%; 
              border: none;
              background: white;
            }
            .loading {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              text-align: center;
              color: #666;
              font-size: 1rem;
              padding: 1rem;
            }
            .error-msg {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              text-align: center;
              color: #ef4444;
              padding: 1.5rem;
              background: white;
              border-radius: 8px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
              max-width: 90%;
              width: 300px;
            }
            .error-msg h4 {
              font-size: 1.1rem;
              margin-bottom: 0.5rem;
            }
            .error-msg p {
              font-size: 0.9rem;
              margin-bottom: 1rem;
            }
            .error-msg button {
              padding: 0.75rem 1.5rem;
              font-size: 0.9rem;
              background: #1e40af;
              color: white;
              border: none;
              border-radius: 6px;
              cursor: pointer;
              width: 100%;
            }
            
            /* Mobile specific styles */
            @media (max-width: 768px) {
              .header {
                padding: 0.5rem;
              }
              .header h3 {
                font-size: 0.9rem;
              }
              .header small {
                font-size: 0.75rem;
              }
              .pdf-container {
                padding-top: 50px;
              }
              .loading {
                font-size: 0.9rem;
                padding: 0.75rem;
              }
              .error-msg {
                padding: 1rem;
                width: 280px;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h3>${pdf.title}</h3>
            <small>TET Study Material • ${pdf.fileSize}</small>
          </div>
          <div class="pdf-container">
            <div class="loading" id="loading">
              📄 Loading PDF...
            </div>
            <iframe 
              class="pdf-frame" 
              src="${blobUrl}" 
              id="pdfFrame"
              onload="handlePDFLoad()"
              onerror="showError()"
            ></iframe>
          </div>
          
          <script>
            let pdfLoadTimeout;
            let isMobileBrowser = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            function handlePDFLoad() {
              clearTimeout(pdfLoadTimeout);
              document.getElementById('loading').style.display = 'none';
              console.log('PDF loaded successfully');
            }
            
            function showError() {
              clearTimeout(pdfLoadTimeout);
              document.getElementById('loading').innerHTML = \`
                <div class="error-msg">
                  <h4>❌ PDF Display Issue</h4>
                  <p>\${isMobileBrowser ? 'Mobile browser cannot display this PDF' : 'Please enable PDF viewer in your browser'}</p>
                  <div style="margin-top: 1rem;">
                    <button onclick="tryDirectPDF()" style="padding: 0.75rem 1.5rem; background: #1e40af; color: white; border: none; border-radius: 6px; cursor: pointer; margin: 0.25rem; width: 100%;">
                      \${isMobileBrowser ? 'Download PDF' : 'Open Direct PDF'}
                    </button>
                    \${isMobileBrowser ? '<button onclick="tryGoogleViewer()" style="padding: 0.75rem 1.5rem; background: #059669; color: white; border: none; border-radius: 6px; cursor: pointer; margin: 0.25rem; width: 100%;">Try Google Viewer</button>' : ''}
                  </div>
                </div>
              \`;
            }
            
            function tryDirectPDF() {
              if (isMobileBrowser) {
                // For mobile, create download link
                const link = document.createElement('a');
                link.href = '${blobUrl}';
                link.download = '${pdf.title}.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                document.getElementById('loading').innerHTML = \`
                  <div class="error-msg">
                    <h4>📥 PDF Downloaded</h4>
                    <p>Check your Downloads folder and open with PDF reader app</p>
                    <button onclick="window.close()" style="padding: 0.75rem 1.5rem; background: #6b7280; color: white; border: none; border-radius: 6px; cursor: pointer; margin-top: 1rem; width: 100%;">
                      Close Window
                    </button>
                  </div>
                \`;
              } else {
                window.open('${blobUrl}', '_self');
              }
            }
            
            function tryGoogleViewer() {
              const googleUrl = 'https://docs.google.com/viewer?url=' + encodeURIComponent('${blobUrl}');
              window.location.href = googleUrl;
            }
            
            // Set timeout to show error if PDF doesn't load within 5 seconds
            pdfLoadTimeout = setTimeout(() => {
              if (document.getElementById('loading').style.display !== 'none') {
                console.log('PDF load timeout - showing error');
                showError();
              }
            }, 5000);
            
            // Security measures to prevent downloads
            window.addEventListener('beforeunload', function() {
              URL.revokeObjectURL('${blobUrl}');
            });
            
            // Disable right-click context menu
            document.addEventListener('contextmenu', function(e) {
              e.preventDefault();
              return false;
            });
            
            // Disable common keyboard shortcuts for saving
            document.addEventListener('keydown', function(e) {
              // Disable Ctrl+S (Save)
              if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                return false;
              }
              // Disable Ctrl+P (Print)
              if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                return false;
              }
              // Disable F12 (Developer Tools)
              if (e.key === 'F12') {
                e.preventDefault();
                return false;
              }
              // Disable Ctrl+Shift+I (Developer Tools)
              if (e.ctrlKey && e.shiftKey && e.key === 'I') {
                e.preventDefault();
                return false;
              }
            });
            
            // Add watermark overlay
            const watermark = document.createElement('div');
            watermark.innerHTML = 'TET Study Material - View Only';
            watermark.style.cssText = \`
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%) rotate(-45deg);
              font-size: 2rem;
              color: rgba(30, 64, 175, 0.1);
              pointer-events: none;
              z-index: 1000;
              font-weight: bold;
              white-space: nowrap;
            \`;
            document.body.appendChild(watermark);
          </script>
        </body>
      </html>
    `);
    
    pdfWindow.document.close();
    
    // Cleanup after 5 minutes
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 300000);
    
    return true;
    
  } catch (error) {
    console.log('Blob method failed:', error);
  }

  // Method 3: Enhanced mobile PDF handling (fallback)
  try {
    console.log('Trying mobile-optimized PDF methods...');
    
    if (isMobileDevice()) {
      console.log('Mobile device detected, using mobile-specific methods...');
      
      // Method 2a: Try creating a download link for mobile
      try {
        const base64Data = pdf.pdfData.split(',')[1];
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const blobUrl = URL.createObjectURL(blob);
        
        // Create a temporary link and click it
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${pdf.title}.pdf`;
        link.target = '_blank';
        
        // For mobile, show user options
        const userChoice = confirm(`Mobile PDF Viewer Options for "${pdf.title}":\n\nOK = Open in browser\nCancel = Download PDF file\n\nChoose your preferred option:`);
        
        if (userChoice) {
          // Try to open in browser
          const mobileWindow = window.open(blobUrl, '_blank');
          if (mobileWindow) {
            console.log('PDF opened in mobile browser');
            return true;
          } else {
            // Fallback to current tab
            window.location.href = blobUrl;
            return true;
          }
        } else {
          // Download the PDF
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(blobUrl);
          console.log('PDF download initiated for mobile');
          return true;
        }
      } catch (mobileError) {
        console.log('Mobile blob method failed:', mobileError);
      }
      
      // Method 2b: Direct data URL for mobile
      try {
        const mobileWindow = window.open(pdf.pdfData, '_blank');
        if (mobileWindow) {
          return true;
        }
        
        // If popup blocked, ask user
        const userConfirm = confirm(`Open PDF "${pdf.title}" in current tab? You can use back button to return.`);
        if (userConfirm) {
          window.location.href = pdf.pdfData;
          return true;
        }
      } catch (directError) {
        console.log('Mobile direct URL failed:', directError);
      }
      
    } else {
      // Desktop fallback
      const directWindow = window.open(pdf.pdfData, '_blank');
      if (directWindow) {
        return true;
      }
    }
  } catch (error) {
    console.log('Mobile PDF methods failed:', error);
  }

  // Method 4: Embed tag with better error handling
  try {
    console.log('Trying embed tag method...');
    
    const embedWindow = window.open('', '_blank', 'width=1200,height=800');
    embedWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${pdf.title}</title>
          <style>
            body { margin: 0; background: #f0f0f0; }
            .header { background: #1e40af; color: white; padding: 0.5rem; text-align: center; }
            .pdf-container { width: 100%; height: calc(100vh - 50px); }
            embed { width: 100%; height: 100%; }
            .fallback { text-align: center; padding: 2rem; background: white; margin: 2rem; border-radius: 8px; }
          </style>
        </head>
        <body>
          <div class="header">${pdf.title} - ${pdf.fileSize}</div>
          <div class="pdf-container">
            <embed src="${pdf.pdfData}" type="application/pdf">
            <div class="fallback">
              <h3>PDF Viewer Required</h3>
              <p>If PDF is not showing, please:</p>
              <ul style="text-align: left; display: inline-block;">
                <li>Enable PDF viewer in browser</li>
                <li>Use Chrome or Firefox browser</li>
                <li>Install PDF viewer extension</li>
              </ul>
              <br><br>
              <button onclick="window.open('${pdf.pdfData}', '_self')" style="padding: 0.5rem 1rem; background: #1e40af; color: white; border: none; border-radius: 4px; cursor: pointer;">
                Open Direct PDF
              </button>
            </div>
          </div>
          
          <script>
            // Security measures
            document.addEventListener('contextmenu', function(e) {
              e.preventDefault();
              return false;
            });
            
            document.addEventListener('keydown', function(e) {
              if (e.ctrlKey && (e.key === 's' || e.key === 'p')) {
                e.preventDefault();
                return false;
              }
              if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
                e.preventDefault();
                return false;
              }
            });
            
            // Add watermark
            const watermark = document.createElement('div');
            watermark.innerHTML = 'TET Study Material - View Only';
            watermark.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-45deg); font-size: 2rem; color: rgba(30, 64, 175, 0.1); pointer-events: none; z-index: 1000; font-weight: bold; white-space: nowrap;';
            document.body.appendChild(watermark);
          </script>
        </body>
      </html>
    `);
    embedWindow.document.close();
    return true;
    
  } catch (error) {
    console.log('Embed method failed:', error);
  }

  // Method 5: Final mobile fallback - Create downloadable link
  if (isMobileDevice()) {
    try {
      console.log('Trying final mobile fallback - downloadable link...');
      
      const base64Data = pdf.pdfData.split(',')[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      
      // Show mobile-specific options
      const mobileOptions = confirm(
        `PDF Viewer Issue Detected!\n\n` +
        `"${pdf.title}" cannot be displayed in browser.\n\n` +
        `Mobile Options:\n` +
        `• OK = Download PDF file\n` +
        `• Cancel = Try Google Drive viewer\n\n` +
        `Choose your preferred option:`
      );
      
      if (mobileOptions) {
        // Download the PDF
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${pdf.title}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        
        alert(`PDF "${pdf.title}" has been downloaded!\n\nCheck your Downloads folder and open with PDF reader app.`);
        return true;
      } else {
        // Try Google Drive PDF viewer
        const googleViewerUrl = `https://drive.google.com/viewerng/viewer?embedded=true&url=${encodeURIComponent(blobUrl)}`;
        const googleWindow = window.open(googleViewerUrl, '_blank');
        
        if (googleWindow) {
          setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
          return true;
        } else {
          // Final fallback - force download
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = `${pdf.title}.pdf`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
          alert(`PDF "${pdf.title}" has been downloaded as fallback!\n\nOpen from Downloads folder.`);
          return true;
        }
      }
    } catch (error) {
      console.log('Final mobile fallback failed:', error);
    }
  }

  // All methods failed
  console.error('All PDF viewing methods failed');
  
  if (isMobileDevice()) {
    alert(`Cannot display PDF on mobile device.\n\nTry:\n1. Use Chrome browser\n2. Enable "Desktop site" mode\n3. Download PDF instead\n4. Use PDF reader app`);
  } else {
    alert('Problem opening PDF. Please:\n1. Use Chrome or Firefox browser\n2. Enable PDF viewer in browser\n3. Contact admin');
  }
  return false;
};

/**
 * Check if browser supports PDF viewing
 */
export const checkPDFSupport = () => {
  const support = {
    embed: !!document.createElement('embed').type,
    object: !!document.createElement('object').data,
    iframe: true, // Most browsers support iframe
    blob: !!window.URL && !!window.URL.createObjectURL
  };
  
  console.log('Browser PDF support:', support);
  return support;
};

/**
 * Validate PDF data format
 */
export const validatePDFData = (pdfData) => {
  if (!pdfData) {
    return { valid: false, error: 'No PDF data' };
  }
  
  if (typeof pdfData !== 'string') {
    return { valid: false, error: 'PDF data is not a string' };
  }
  
  if (!pdfData.startsWith('data:application/pdf;base64,')) {
    return { valid: false, error: 'Invalid PDF data format' };
  }
  
  const base64Part = pdfData.split(',')[1];
  if (!base64Part || base64Part.length < 100) {
    return { valid: false, error: 'PDF data too short or invalid' };
  }
  
  return { valid: true };
};
