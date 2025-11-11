import React from 'react';
import { Link } from 'react-router-dom';
import NotificationBell from './NotificationBell';

export default function Navbar({ user, onLogout }) {
  return (
    <nav
      style={{
        background: '#1976d2',
        color: '#fff',
        padding: '1rem 2rem',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
      aria-label="Main navigation"
    >
      <div style={{ fontWeight: 'bold', fontSize: '1.3rem' }}>Ubuntu Link AI Agency</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#fff', marginRight: 16, textDecoration: 'none' }} aria-label="Home">Home</Link>
        {!user ? (
          <Link to="/auth" style={{ color: '#fff', fontWeight: 'bold', textDecoration: 'none' }} aria-label="Sign Up or Sign In">Sign Up / Sign In</Link>
        ) : (
          <>
            <NotificationBell />
            <Link to="/dashboard" style={{ color: '#fff', marginRight: 16, textDecoration: 'none' }} aria-label="Dashboard">Dashboard</Link>
            <Link to="/jobs" style={{ color: '#fff', marginRight: 16, textDecoration: 'none' }} aria-label="Jobs">Jobs</Link>
            <Link to="/scholarships" style={{ color: '#fff', marginRight: 16, textDecoration: 'none' }} aria-label="Bursaries">Scholarships</Link>
            <Link to="/mentorship" style={{ color: '#fff', marginRight: 16, textDecoration: 'none' }} aria-label="Mentorship">Mentorship</Link>
            <Link to="/resume" style={{ color: '#fff', marginRight: 16, textDecoration: 'none' }} aria-label="Resume Builder">Resume Builder</Link>
            <Link to="/admin" style={{ color: '#fff', marginRight: 16, textDecoration: 'none' }} aria-label="Admin">Admin</Link>
            <button
              onClick={onLogout}
              style={{background:'#d32f2f',color:'#fff',border:'none',borderRadius:8,padding:'0.5rem 1.2rem',fontWeight:'bold',marginLeft:16,cursor:'pointer'}}
              aria-label="Logout"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
