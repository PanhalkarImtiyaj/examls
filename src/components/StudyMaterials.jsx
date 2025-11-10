import React, { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase/config';
import { openPDFViewer, validatePDFData, checkPDFSupport } from '../utils/pdfViewer';

const StudyMaterials = () => {
  const [pdfs, setPdfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load PDFs from Firebase Realtime Database
  useEffect(() => {
    console.log('Fetching PDFs from Firebase Realtime Database...');
    
    const pdfsRef = ref(database, 'uploadedPDFs');
    
    const unsubscribe = onValue(pdfsRef, (snapshot) => {
      try {
        if (snapshot.exists()) {
          const data = snapshot.val();
          console.log('Raw Firebase data:', data);
          
          const pdfsArray = Object.keys(data).map(key => {
            const pdfItem = {
              id: key,
              ...data[key]
            };
            
            // Debug PDF data
            console.log(`PDF ${key}:`, {
              title: pdfItem.title,
              hasData: !!pdfItem.pdfData,
              dataLength: pdfItem.pdfData ? pdfItem.pdfData.length : 0,
              fileName: pdfItem.fileName,
              fileSize: pdfItem.fileSize
            });
            
            return pdfItem;
          });
          
          // Sort by creation date (newest first)
          const sortedPdfs = pdfsArray.sort((a, b) => 
            new Date(b.createdAt) - new Date(a.createdAt)
          );
          
          setPdfs(sortedPdfs);
          console.log('PDFs loaded successfully:', sortedPdfs.length, 'files');
          
          // Check if any PDFs have data
          const pdfsWithData = sortedPdfs.filter(pdf => pdf.pdfData);
          console.log('PDFs with data:', pdfsWithData.length);
          
        } else {
          setPdfs([]);
          console.log('No PDFs found in database');
        }
        setError(null);
      } catch (err) {
        console.error('Error processing PDF data:', err);
        setError('Error loading PDFs: ' + err.message);
      } finally {
        setLoading(false);
      }
    }, (err) => {
      console.error('Error fetching PDFs:', err);
      setError('Failed to connect to database: ' + err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Check browser support on component mount
  useEffect(() => {
    checkPDFSupport();
  }, []);

  // Handle PDF viewing with improved error handling
  const handleViewPDFFullscreen = (pdf) => {
    console.log('Attempting to open PDF:', pdf.title);
    
    // Check if mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;
    
    // Validate PDF data first
    const validation = validatePDFData(pdf.pdfData);
    if (!validation.valid) {
      console.error('PDF validation failed:', validation.error);
      alert(`PDF data issue: ${validation.error}`);
      return;
    }

    // Show loading message for mobile users
    if (isMobile) {
      const loadingMsg = document.createElement('div');
      loadingMsg.id = 'pdf-loading-overlay';
      loadingMsg.innerHTML = `
        <div style="
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          color: white;
          font-family: Arial, sans-serif;
        ">
          <div style="text-align: center; padding: 2rem;">
            <div style="font-size: 2rem; margin-bottom: 1rem;">📄</div>
            <div style="font-size: 1.2rem; margin-bottom: 0.5rem;">Opening PDF...</div>
            <div style="font-size: 0.9rem; opacity: 0.8;">${pdf.title}</div>
          </div>
        </div>
      `;
      document.body.appendChild(loadingMsg);
      
      // Remove loading overlay after 3 seconds
      setTimeout(() => {
        const overlay = document.getElementById('pdf-loading-overlay');
        if (overlay) overlay.remove();
      }, 3000);
    }

    // Try to open PDF with fallback methods
    const success = openPDFViewer(pdf);
    
    if (!success) {
      console.error('Failed to open PDF:', pdf.title);
      
      // Remove loading overlay if still present
      const overlay = document.getElementById('pdf-loading-overlay');
      if (overlay) overlay.remove();
      
      // Show mobile-specific error message
      if (isMobile) {
        alert(`Mobile PDF Display Issue: ${pdf.title}\n\nSolutions:\n1. Use Chrome browser (recommended)\n2. Enable "Desktop site" mode\n3. Allow popups for this site\n4. Download PDF and open in PDF app\n5. Try different mobile browser`);
      } else {
        alert(`Could not open PDF: ${pdf.title}\n\nPlease:\n1. Update your browser\n2. Enable PDF viewer\n3. Contact admin`);
      }
    }
  };


  // Get icon based on PDF title/category
  const getPDFIcon = (title) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('math')) return { icon: 'bx-calculator', color: '#3b82f6' };
    if (titleLower.includes('english') || titleLower.includes('grammar')) return { icon: 'bx-book-open', color: '#10b981' };
    if (titleLower.includes('child') || titleLower.includes('development')) return { icon: 'bx-brain', color: '#f59e0b' };
    if (titleLower.includes('environment') || titleLower.includes('science')) return { icon: 'bx-leaf', color: '#22c55e' };
    if (titleLower.includes('hindi') || titleLower.includes('literature')) return { icon: 'bx-font', color: '#ef4444' };
    if (titleLower.includes('social') || titleLower.includes('history')) return { icon: 'bx-world', color: '#8b5cf6' };
    return { icon: 'bx-file-pdf', color: '#6b7280' };
  };

  if (loading) {
    return (
      <div className="pdf-menu-section">
        <div className="section-header">
          <h2>
            <i className='bx bx-file-blank'></i>
            Study Materials
          </h2>
          <p>Loading PDF guides from database...</p>
        </div>
        <div className="loading-state">
          <i className='bx bx-loader-alt bx-spin'></i>
          <p>Fetching study materials...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pdf-menu-section">
        <div className="section-header">
          <h2>
            <i className='bx bx-file-blank'></i>
            Study Materials
          </h2>
          <p>Error loading study materials</p>
        </div>
        <div className="error-state">
          <i className='bx bx-error-circle'></i>
          <p>{error}</p>
          <button 
            className="btn btn-outline"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (pdfs.length === 0) {
    return (
      <div className="pdf-menu-section">
        <div className="section-header">
          <h2>
            <i className='bx bx-file-blank'></i>
            Study Materials
          </h2>
          <p>No study materials available yet</p>
        </div>
        <div className="empty-state">
          <i className='bx bx-folder-open'></i>
          <p>Study materials will appear here once uploaded by admin</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-menu-section">
      <div className="section-header">
        <h2>
          <i className='bx bx-file-blank'></i>
          Study Materials
        </h2>
        <p>Access comprehensive PDF guides for TET preparation ({pdfs.length} materials available)</p>
      </div>
      
      <div className="pdf-menu-grid">
        {pdfs.map((pdf) => {
          const iconData = getPDFIcon(pdf.title);
          return (
            <div 
              key={pdf.id} 
              className="pdf-menu-card firebase-pdf-card clickable-pdf-card"
              onClick={() => handleViewPDFFullscreen(pdf)}
              title="Click to view PDF"
            >
              <div className="pdf-menu-icon">
                <i className={`bx ${iconData.icon || 'bx-file-pdf'}`}></i>
              </div>
              <div className="pdf-menu-content">
                <h3>{pdf.title}</h3>
                <p>Uploaded on {new Date(pdf.createdAt).toLocaleDateString('en-US')}</p>
              </div>
              <div className="pdf-menu-actions">
                <button
                  className="btn btn-primary btn-view-pdf"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewPDFFullscreen(pdf);
                  }}
                  title="View PDF"
                >
                  <i className='bx bx-show'></i>
                  {/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768 ? 'View/Download PDF' : 'View PDF'}
                </button>
                {(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768) && (
                  <small style={{fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem', display: 'block'}}>
                    📱 Mobile: May download instead of viewing
                  </small>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudyMaterials;
