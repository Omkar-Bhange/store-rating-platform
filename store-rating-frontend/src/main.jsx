import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
//import './styles/globals.css';
import "./index.css";

// Performance monitoring in development
const isDevelopment = import.meta.env.MODE === 'development';
const isProduction = import.meta.env.MODE === 'production';

// Console branding
const consoleBranding = () => {
  console.log(
    '%c🏪 Store Rating Platform %c v1.0.0 ',
    'background:#4F46E5; padding:8px 12px; border-radius:4px 0 0 4px; color:white; font-weight:bold; font-size:14px;',
    'background:#1F2937; padding:8px 12px; border-radius:0 4px 4px 0; color:#E5E7EB; font-size:14px;'
  );
  console.log(
    '%c🔧 Built with React 19, Vite, Tailwind CSS, Redux Toolkit',
    'color: #6B7280; font-size: 12px;'
  );
  console.log(
    '%c📚 Documentation: https://github.com/your-repo/store-rating-platform',
    'color: #6B7280; font-size: 12px;'
  );
};

// Performance reporting
const reportPerformance = () => {
  if (isProduction && 'performance' in window) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    const domLoadTime = perfData.domContentLoadedEventEnd - perfData.navigationStart;
    
    // Log performance metrics in development
    if (isDevelopment) {
      console.log(`📊 Page Load Time: ${pageLoadTime}ms`);
      console.log(`📊 DOM Load Time: ${domLoadTime}ms`);
    }
    
    // Could send to analytics service in production
    // analytics.track('page_load', { pageLoadTime, domLoadTime });
  }
};

// Error logging
const logError = (error, errorInfo) => {
  console.error('Application Error:', error);
  console.error('Error Info:', errorInfo);
  
  // Could send to error tracking service in production
  if (isProduction) {
    // Sentry.captureException(error, { extra: errorInfo });
  }
};

// Check for browser compatibility
const checkBrowserCompatibility = () => {
  if (typeof window === 'undefined') return true;
  
  // Check for required features
  const requiredFeatures = [
    'Promise',
    'fetch',
    'IntersectionObserver',
    'ResizeObserver',
    'URLSearchParams',
    'localStorage',
    'sessionStorage',
  ];
  
  const missingFeatures = requiredFeatures.filter(feature => {
    if (feature === 'IntersectionObserver' || feature === 'ResizeObserver') {
      return !(feature in window);
    }
    if (feature === 'fetch') {
      return !window.fetch;
    }
    if (feature === 'localStorage' || feature === 'sessionStorage') {
      try {
        window[feature].setItem('test', 'test');
        window[feature].removeItem('test');
        return false;
      } catch {
        return true;
      }
    }
    return !(feature in window);
  });
  
  if (missingFeatures.length > 0) {
    console.warn('⚠️ Missing browser features:', missingFeatures);
    return false;
  }
  
  return true;
};

// Initialize application
const initApp = () => {
  // Check browser compatibility
  const isCompatible = checkBrowserCompatibility();
  if (!isCompatible) {
    // Show fallback message for unsupported browsers
    const root = document.getElementById('root');
    if (root) {
      root.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;flex-direction:column;padding:20px;font-family:sans-serif;text-align:center;">
          <h1 style="font-size:24px;color:#1F2937;margin-bottom:12px;">⚠️ Browser Not Supported</h1>
          <p style="color:#6B7280;max-width:500px;line-height:1.6;">
            Your browser does not support some features required by this application.
            Please update to the latest version of Chrome, Firefox, Safari, or Edge.
          </p>
        </div>
      `;
    }
    return;
  }

  // Get root element
  const rootElement = document.getElementById('root');
  
  if (!rootElement) {
    console.error('❌ Root element not found! Make sure index.html has a <div id="root"></div>');
    return;
  }

  // Create root
  const root = ReactDOM.createRoot(rootElement);

  // Render app
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  // Report performance
  window.addEventListener('load', () => {
    setTimeout(reportPerformance, 0);
  });

  // Log app startup
  consoleBranding();
  console.log('✅ Application initialized successfully');
  console.log(`🕒 ${new Date().toLocaleString()}`);
};

// Handle application errors
window.addEventListener('error', (event) => {
  logError(event.error, { 
    message: event.message, 
    filename: event.filename, 
    lineno: event.lineno, 
    colno: event.colno 
  });
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  logError(event.reason, { 
    message: 'Unhandled Promise Rejection',
    promise: event.promise,
  });
});

// Start the application
try {
  initApp();
} catch (error) {
  logError(error, { 
    message: 'Failed to initialize application',
    stack: error.stack,
  });
  
  // Show fallback UI
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;flex-direction:column;padding:20px;font-family:sans-serif;text-align:center;">
        <h1 style="font-size:24px;color:#DC2626;margin-bottom:12px;">🚨 Application Error</h1>
        <p style="color:#6B7280;max-width:500px;line-height:1.6;margin-bottom:16px;">
          Something went wrong while loading the application. Please try refreshing the page.
        </p>
        <button 
          onclick="window.location.reload()" 
          style="padding:10px 24px;background:#4F46E5;color:white;border:none;border-radius:8px;cursor:pointer;font-size:14px;font-weight:500;"
        >
          Refresh Page
        </button>
      </div>
    `;
  }
}

// Register service worker in production
if (isProduction && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        console.log('✅ Service Worker registered successfully:', registration);
      })
      .catch((error) => {
        console.warn('⚠️ Service Worker registration failed:', error);
      });
  });
}

// Enable hot module replacement in development
if (isDevelopment && import.meta.hot) {
  import.meta.hot.accept();
}