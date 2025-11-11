import React, { useContext, useEffect, useState } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { UserContext } from '../App';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const user = useContext(UserContext);
  const [jobs, setJobs] = useState([]);
  const [bursaries, setBursaries] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !user.uid) return;
    setLoading(true);
    // Fetch jobs applied by user
    getDocs(query(collection(db, 'activities'), where('userId', '==', user.uid), where('type', '==', 'apply_job')))
      .then(snapshot => setJobs(snapshot.docs.map(doc => doc.data())))
      .catch(() => setJobs([]));
    // Fetch bursaries viewed/applied by user
    getDocs(query(collection(db, 'activities'), where('userId', '==', user.uid), where('type', 'in', ['view_bursary', 'apply_bursary'])))
      .then(snapshot => setBursaries(snapshot.docs.map(doc => doc.data())))
      .catch(() => setBursaries([]));
    // Fetch recent activities
    getDocs(query(collection(db, 'activities'), where('userId', '==', user.uid)))
      .then(snapshot => setActivities(snapshot.docs.map(doc => doc.data())))
      .catch(() => setActivities([]))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return <main style={{padding:'2rem',textAlign:'center'}}>Please sign in to view your dashboard.</main>;

  return (
    <main style={{padding:'2rem',maxWidth:900,margin:'0 auto'}}>
      <h1 style={{color:'#1976d2'}}>Welcome, {user.name || user.email}</h1>
      <section style={{marginBottom:'2rem'}}>
        <h2 style={{color:'#388e3c'}}>Your Jobs</h2>
        {jobs.length === 0 ? <p>No job applications yet.</p> : (
          <ul>{jobs.map((j,i) => <li key={i}>{j.jobTitle || j.job || 'Job'} - {j.timestamp && j.timestamp.seconds ? new Date(j.timestamp.seconds*1000).toLocaleString() : ''}</li>)}</ul>
        )}
        <Link to="/jobs" style={{color:'#1976d2',textDecoration:'underline'}}>Browse Jobs</Link>
      </section>
      <section style={{marginBottom:'2rem'}}>
        <h2 style={{color:'#fbc02d'}}>Your Bursaries</h2>
        {bursaries.length === 0 ? <p>No bursary activity yet.</p> : (
          <ul>{bursaries.map((b,i) => <li key={i}>{b.bursary || 'Bursary'} - {b.timestamp && b.timestamp.seconds ? new Date(b.timestamp.seconds*1000).toLocaleString() : ''}</li>)}</ul>
        )}
        <Link to="/scholarships" style={{color:'#1976d2',textDecoration:'underline'}}>Browse Bursaries</Link>
      </section>
      <section>
        <h2 style={{color:'#1976d2'}}>Recent Activity</h2>
        {activities.length === 0 ? <p>No recent activity.</p> : (
          <ul>{activities.map((a,i) => <li key={i}>{a.type} - {a.timestamp && a.timestamp.seconds ? new Date(a.timestamp.seconds*1000).toLocaleString() : ''}</li>)}</ul>
        )}
      </section>
    </main>
  );
}
