import React, { useState, useEffect } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [adminForm, setAdminForm] = useState({ email: '', password: '' });
  const [adminError, setAdminError] = useState('');
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Fetch users from Firestore 'users' collection
    getDocs(collection(db, 'users')).then(snapshot => {
      setUsers(snapshot.docs.map(doc => doc.data()));
    });
    // Fetch activities from Firestore 'activities' collection
    getDocs(collection(db, 'activities')).then(snapshot => {
      setActivities(snapshot.docs.map(doc => doc.data()));
    });
  }, []);

  function validateAdminForm() {
    if (!adminForm.email.trim()) return 'Email required.';
    if (!/^\S+@\S+\.\S+$/.test(adminForm.email)) return 'Invalid email format.';
    // Block common spam/scam emails
    const spamEmails = [
      'oooo@gmail.com',
      '000000@gmail.com',
      '00000@gmail.com',
      'test@gmail.com',
      'admin@admin.com',
      'password@gmail.com'
    ];
    if (spamEmails.includes(adminForm.email.trim().toLowerCase()) || /^0+$/.test(adminForm.email.split('@')[0])) {
      return 'Suspicious or spam email not allowed.';
    }
    if (!adminForm.password.trim()) return 'Password required.';
    // Block common spam/scam passwords
    const spamPasswords = ['00000', '12345', 'password', 'admin', 'test', 'qwerty'];
    if (spamPasswords.includes(adminForm.password.trim().toLowerCase()) || /^0+$/.test(adminForm.password)) {
      return 'Suspicious or spam password not allowed.';
    }
    return '';
  }

  function handleLogin(e) {
    e.preventDefault();
    setAdminError('');
    const err = validateAdminForm();
    if (err) {
      setAdminError(err);
      return;
    }
    if (adminForm.email === 'admin@gmail.com' && adminForm.password === 'Admin@2025') {
      setLoggedIn(true);
    } else {
      setAdminError('Invalid admin credentials.');
    }
  }

  return (
    <main style={{padding: '2rem', maxWidth: 900, margin: '0 auto'}}>
      <h1 style={{color: '#1976d2', fontSize: '2rem'}}>Admin Dashboard</h1>
      {!loggedIn ? (
        <section style={{background: '#fffde7', borderRadius: 12, padding: '2rem', marginBottom: '2rem', boxShadow: '0 2px 8px #fbc02d44', textAlign: 'center'}}>
          <h2 style={{color: '#fbc02d'}}>Admin Login</h2>
          <form onSubmit={handleLogin} style={{display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', maxWidth: 320, margin: '0 auto'}}>
            <input type="email" placeholder="Email" value={adminForm.email} onChange={e => setAdminForm(f => ({...f, email: e.target.value}))} style={{padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc', width: '100%'}} />
            <input type="password" placeholder="Password" value={adminForm.password} onChange={e => setAdminForm(f => ({...f, password: e.target.value}))} style={{padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc', width: '100%'}} />
            <button type="submit" style={{background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7rem 1.5rem', fontSize: '1rem'}}>Login</button>
            {adminError && <div style={{color: 'red', marginTop: '0.5rem'}}>{adminError}</div>}
          </form>
        </section>
      ) : (
        <>
          <section style={{background: '#e3f2fd', borderRadius: 12, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 8px #1976d211'}}>
            <h2 style={{color: '#1976d2'}}>User Management</h2>
            <table style={{width: '100%', borderCollapse: 'collapse', marginBottom: '1rem'}}>
              <thead>
                <tr style={{background: '#1976d2', color: '#fff'}}>
                  <th style={{padding: '0.7rem', borderRadius: '8px 0 0 8px'}}>Name</th>
                  <th style={{padding: '0.7rem'}}>Email</th>
                  <th style={{padding: '0.7rem'}}>Last Active</th>
                  <th style={{padding: '0.7rem', borderRadius: '0 8px 8px 0'}}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={i} style={{background: i % 2 === 0 ? '#fff' : '#e3f2fd'}}>
                    <td style={{padding: '0.7rem'}}>{u.name}</td>
                    <td style={{padding: '0.7rem'}}>{u.email}</td>
                    <td style={{padding: '0.7rem'}}>{u.lastActive && typeof u.lastActive === 'object' && u.lastActive.seconds ? new Date(u.lastActive.seconds * 1000).toLocaleString() : u.lastActive || ''}</td>
                    <td style={{padding: '0.7rem'}}>{Array.isArray(u.actions) ? u.actions.join(', ') : (u.actions || '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button style={{background: '#388e3c', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7rem 1.5rem', fontSize: '1rem'}}>Export Users (CSV)</button>
          </section>
          <section style={{background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px #1976d211'}}>
            <h2 style={{color: '#1976d2'}}>Activity Log</h2>
            <table style={{width: '100%', borderCollapse: 'collapse'}}>
              <thead>
                <tr style={{background: '#1976d2', color: '#fff'}}>
                  <th style={{padding: '0.7rem', borderRadius: '8px 0 0 8px'}}>User</th>
                  <th style={{padding: '0.7rem'}}>Action</th>
                  <th style={{padding: '0.7rem', borderRadius: '0 8px 8px 0'}}>Time</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((a, i) => (
                  <tr key={i} style={{background: i % 2 === 0 ? '#fff' : '#e3f2fd'}}>
                    <td style={{padding: '0.7rem'}}>{a.user}</td>
                    <td style={{padding: '0.7rem'}}>{a.action}</td>
                    <td style={{padding: '0.7rem'}}>{a.time && typeof a.time === 'object' && a.time.seconds ? new Date(a.time.seconds * 1000).toLocaleString() : a.time || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </main>
  );
}
