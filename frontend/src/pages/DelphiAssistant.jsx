// src/pages/DelphiAssistant.jsx
// Delphi chatbot page
import React from 'react';

// Set REACT_APP_DELPHI_URL in .env when the chatbot runs on another machine, e.g. http://<server-ip>:8765
const DELPHI_URL = process.env.REACT_APP_DELPHI_URL || 'http://localhost:8765';

const DelphiAssistant = () => (
  <div
    style={{
      position: 'fixed',
      top: 98,      // below the top bar
      left: 80,     // right of the left nav bar
      right: 0,
      bottom: 0,
      background: '#f5f5f5',
    }}
  >
    <iframe
      src={DELPHI_URL}
      title="NVision Delphi Assistant"
      style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
    />
  </div>
);

export default DelphiAssistant;
