import 'bootstrap/dist/css/bootstrap.min.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';  // Make sure you have an index.css or delete this line if you don't have it
import App from './App.jsx';  // Import the App component

// Create the root element and render the React app
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
