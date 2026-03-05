import React, { useState } from 'react';
import RoleSelector from './RoleSelector';
import SupplyChainTracker from './SupplyChainTracker';

const App = () => {
  const [role, setRole] = useState('manufacturer');

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #232946 0%, #6d6ee7 100%)',
      color: '#fff',
      fontFamily: 'Segoe UI, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 0.5s',
    }}>
      <div style={{
        background: 'rgba(30, 30, 60, 0.85)',
        borderRadius: '16px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
        padding: '2rem',
        width: '90%',
        maxWidth: '600px',
        margin: '2rem auto',
      }}>
        <h1 style={{
          background: 'linear-gradient(90deg, #6d6ee7, #a084ee)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold',
          fontSize: '2.5rem',
          marginBottom: '1rem',
        }}>Supply Chain Dashboard</h1>
        <RoleSelector onRoleSelect={setRole} />
        <SupplyChainTracker role={role} />
        {/* Subtle blockchain animation placeholder */}
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="36" fill="none" stroke="#a084ee" strokeWidth="4" strokeDasharray="12 6" />
            <circle cx="40" cy="40" r="24" fill="none" stroke="#6d6ee7" strokeWidth="2" strokeDasharray="8 4" />
            <circle cx="40" cy="40" r="12" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="4 2" />
          </svg>
          <div style={{ color: '#a084ee', fontSize: '0.9rem', marginTop: '0.5rem' }}>Blockchain Secured</div>
        </div>
      </div>
    </div>
  );
};

export default App;
