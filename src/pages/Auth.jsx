import React, { useState } from 'react';
import { getAuth, sendPasswordResetEmail, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp, addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { useNavigate } from 'react-router-dom';

const emailRegex = /^[\w-.]+@(gmail\.com|outlook\.com|icloud\.com)$/i;
const passwordRegex = /^.{6,}$/;

function getPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

export default function Auth({ setUser }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signup');
  const [form, setForm] = useState({ name: '', email: '', password: '', interest: '', human: false });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resetMsg, setResetMsg] = useState('');

  function validate() {
    if (mode === 'signup' && !form.name.trim()) return 'Name required.';
    if (!form.email.trim()) return 'Email required.';
    if (!emailRegex.test(form.email)) return 'Email must be @gmail.com, @outlook.com, or @icloud.com.';
    // Block common spam/scam emails
    const spamEmails = [
      'oooo@gmail.com',
      '000000@gmail.com',
      '00000@gmail.com',
      'test@gmail.com',
      'admin@admin.com',
      'password@gmail.com'
    ];
    if (spamEmails.includes(form.email.trim().toLowerCase()) || /^0+$/.test(form.email.split('@')[0])) {
      return 'Suspicious or spam email not allowed.';
    }
    if (!form.password.trim()) return 'Password required.';
    // Block common spam/scam passwords
    const spamPasswords = ['00000', '12345', 'password', 'admin', 'test', 'qwerty'];
    if (spamPasswords.includes(form.password.trim().toLowerCase()) || /^0+$/.test(form.password)) {
      return 'Suspicious or spam password not allowed.';
    }
    if (!passwordRegex.test(form.password)) return 'Password must be at least 6 characters.';
    if (mode === 'signup' && !form.interest.trim()) return 'Please select your interest.';
    if (!form.human) return 'Please confirm you are human.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const err = validate();
    if (err) return setError(err);
    if (mode === 'signup') {
      const auth = getAuth();
      const db = getFirestore();
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
        if (userCredential && userCredential.user) {
          const user = userCredential.user;
          // Add user record to Firestore
          await setDoc(doc(db, 'users', user.uid), {
            email: form.email,
            createdAt: serverTimestamp(),
            role: 'user',
            // Add more fields as needed
          });
          // Log activity
          await addDoc(collection(db, 'activities'), {
            user: form.name,
            action: 'Signed up',
            time: serverTimestamp()
          });
          setSuccess('Signup successful! Please sign in.');
          setTimeout(() => setMode('login'), 1200);
        }
      } catch (err) {
        if (err.code === 'auth/email-already-in-use') {
          setError('This email is already registered. Please log in instead.');
        } else {
          setError(err.message);
        }
      }
      // ...existing code...
    } else {
      // Log login activity
      await addDoc(collection(db, 'activities'), {
        user: form.name,
        action: 'Logged in',
        time: serverTimestamp()
      });
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => {
        setUser({ name: form.name, email: form.email, interest: form.interest });
        navigate('/');
      }, 1200);
    }
  }

  const passwordStrength = getPasswordStrength(form.password);
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  const strengthColors = ['#d32f2f', '#f57c00', '#fbc02d', '#1976d2', '#388e3c', '#2e7d32'];

  function handlePasswordReset(e) {
    e.preventDefault();
    setResetMsg('');
    if (!form.email) {
      setResetMsg('Please enter your email above first.');
      return;
    }
    const auth = getAuth();
    sendPasswordResetEmail(auth, form.email)
      .then(() => setResetMsg('Password reset email sent! Check your inbox.'))
      .catch(err => setResetMsg('Error: ' + (err.message || 'Could not send email.')));
  }

  return (
    <main style={{padding: '2rem', maxWidth: 400, margin: '0 auto'}}>
      <h1 style={{color: '#1976d2'}}>{mode === 'signup' ? 'Sign Up' : 'Sign In'}</h1>
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        {mode === 'signup' && (
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            required
            style={{padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc'}}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          required
          style={{padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc'}}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
          required
          style={{padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc'}}
        />
        {mode === 'signup' && (
          <div style={{marginBottom: '-0.5rem'}}>
            <div style={{height: '8px', width: '100%', background: '#eee', borderRadius: 4, marginBottom: '0.3rem'}}>
              <div style={{height: '8px', width: `${(passwordStrength/5)*100}%`, background: strengthColors[passwordStrength], borderRadius: 4, transition: 'width 0.3s'}}></div>
            </div>
            <span style={{fontSize: '0.95rem', color: strengthColors[passwordStrength]}}>{strengthLabels[passwordStrength]}</span>
          </div>
        )}
        {mode === 'signup' && (
          <select
            value={form.interest}
            onChange={e => setForm(f => ({ ...f, interest: e.target.value }))}
            required
            style={{padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc'}}
          >
            <option value="">What are you looking for?</option>
            <option value="jobs">Jobs</option>
            <option value="scholarships">Scholarships</option>
            <option value="mentorship">Mentorship</option>
            <option value="resume">Resume Builder</option>
          </select>
        )}
        <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.98rem'}}>
          <input
            type="checkbox"
            checked={form.human}
            onChange={e => setForm(f => ({ ...f, human: e.target.checked }))}
            required
          />
          I am human
        </label>
        {error && <div style={{color: 'red', fontSize: '0.95rem'}}>{error}</div>}
        {success && <div style={{color: 'green', fontSize: '0.95rem'}}>{success}</div>}
        <button type="submit" style={{background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7rem', fontWeight: 'bold'}}>
          {mode === 'signup' ? 'Sign Up' : 'Sign In'}
        </button>
        {mode === 'login' && (
          <button
            type="button"
            onClick={handlePasswordReset}
            style={{background: 'none', border: 'none', color: '#1976d2', textDecoration: 'underline', cursor: 'pointer', marginTop: '0.5rem'}}
          >
            Forgot password?
          </button>
        )}
        {resetMsg && <div style={{color: resetMsg.startsWith('Error') ? 'red' : 'green', fontSize: '0.95rem'}}>{resetMsg}</div>}
      </form>
      <div style={{marginTop: '1rem', textAlign: 'center'}}>
        <button onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setError(''); setSuccess(''); }} style={{background: 'none', border: 'none', color: '#1976d2', textDecoration: 'underline', cursor: 'pointer'}}>
          {mode === 'signup' ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
        </button>
      </div>
    </main>
  );
}
