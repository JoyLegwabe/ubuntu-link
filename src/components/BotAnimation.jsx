import React from 'react';

export default function BotAnimation() {
  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '1.5rem'}}>
      <div style={{width: 120, height: 120, position: 'relative'}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', background: 'linear-gradient(135deg, #1976d2 60%, #fff 100%)', boxShadow: '0 4px 16px #1976d222', position: 'absolute', top: 0, left: 0}}></div>
        <div style={{position: 'absolute', top: 35, left: 35, width: 50, height: 50, borderRadius: '50%', background: '#fff', border: '3px solid #1976d2', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
          <span style={{fontSize: 32, color: '#1976d2'}}>🤖</span>
        </div>
        <div style={{position: 'absolute', bottom: 18, left: 30, width: 60, height: 18, borderRadius: '0 0 30px 30px', background: '#1976d2', opacity: 0.15}}></div>
      </div>
    </div>
  );
}
