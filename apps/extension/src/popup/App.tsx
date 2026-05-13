import React, { useState } from 'react';

const Popup = () => {
  const [isEnabled, setIsEnabled] = useState(true);

  return (
    <div style={{ width: '320px', padding: '16px', backgroundColor: '#0f172a', color: 'white' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Enterprise AdBlock</h1>
        <button
          onClick={() => setIsEnabled(!isEnabled)}
          style={{ padding: '4px 12px', borderRadius: '4px', backgroundColor: isEnabled ? '#16a34a' : '#dc2626', border: 'none', color: 'white' }}
        >
          {isEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
      <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', padding: '24px', textAlign: 'center' }}>
        <span style={{ fontSize: '2.25rem', fontWeight: '900', color: '#60a5fa' }}>0</span>
        <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '8px' }}>Ads Blocked on this Page</p>
      </div>
    </div>
  );
};

export default Popup;
