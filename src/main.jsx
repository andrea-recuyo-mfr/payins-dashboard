import React from 'react';
import ReactDOM from 'react-dom/client';
import { PayinsPage } from './components/PayinsPage';
import './styles.css';

// Load DM Sans from Google Fonts (accessible via CDN)
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&display=swap';
document.head.appendChild(link);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PayinsPage />
  </React.StrictMode>
);
