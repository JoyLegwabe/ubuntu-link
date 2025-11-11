export default Jobs;
import React, { useEffect, useState, useContext } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, addDoc, serverTimestamp, getDocs, query, where } from 'firebase/firestore';
import { UserContext } from '../App';

function Jobs() {

  const jobImages = [
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1515165562835-cf7747d3f17f?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1482062364825-616fd23b8fc1?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1465101178521-c1a4c8a0f8f9?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80',
  ];

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [appliedJobs, setAppliedJobs] = useState([]);
  const user = useContext(UserContext);

  useEffect(() => {
    fetch('https://remotive.com/api/remote-jobs?category=software-dev')
      .then(res => res.json())
      .then(data => {
        setJobs(data.jobs.slice(0, 10)); // Show top 10 jobs
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!user || !user.uid) return;
    const q = query(collection(db, 'appliedJobs'), where('userId', '==', user.uid));
    getDocs(q).then(snapshot => {
      setAppliedJobs(snapshot.docs.map(doc => doc.data().jobId));
    });
  }, [user]);

  async function logJobApply(job) {
    if (!user || !user.uid) return;
    await addDoc(collection(db, 'activities'), {
      user: user.name,
      action: `Applied for job: ${job.title} at ${job.company_name}`,
      time: serverTimestamp()
    });
    // Track applied job
    await addDoc(collection(db, 'appliedJobs'), {
      userId: user.uid,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company_name,
      appliedAt: serverTimestamp()
    });
    setAppliedJobs(prev => [...prev, job.id]);
  }

  // Get unique locations for filter dropdown
  const locations = Array.from(new Set(jobs.map(j => j.candidate_required_location))).filter(Boolean);

  // Filter jobs by search and location
  const filteredJobs = jobs.filter(j =>
    (!search || j.title.toLowerCase().includes(search.toLowerCase()) || j.company_name.toLowerCase().includes(search.toLowerCase())) &&
    (!location || j.candidate_required_location === location)
  );

  return (
    <main style={{padding: '2rem', maxWidth: 900, margin: '0 auto'}}>
      <h1 style={{color: '#1976d2', fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', fontWeight: 'bold', letterSpacing: '1px'}}>Find Your Next Opportunity</h1>
      <section style={{marginBottom: '2rem'}}>
        <h2 style={{color: '#1976d2', textAlign: 'center', fontSize: '2rem', marginBottom: '1.5rem'}}>Latest Jobs</h2>
        <div style={{display:'flex',gap:'1rem',marginBottom:'1.5rem',flexWrap:'wrap',justifyContent:'center'}}>
          <input
            type="text"
            placeholder="Search jobs or companies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{padding:'0.7rem',borderRadius:8,border:'1px solid #90caf9',flex:'1 1 200px'}}
            aria-label="Search jobs"
          />
          <select
            value={location}
            onChange={e => setLocation(e.target.value)}
            style={{padding:'0.7rem',borderRadius:8,border:'1px solid #90caf9',flex:'1 1 160px'}}
            aria-label="Filter by location"
          >
            <option value="">All Locations</option>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        {loading ? <p style={{textAlign: 'center'}}>Loading jobs...</p> : (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem'}}>
            {filteredJobs.map((job, idx) => (
              <div key={job.id} style={{background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #1976d222', overflow: 'hidden', transition: 'transform 0.2s', border: '1px solid #e3f2fd', position: 'relative'}}>
                <img src={jobImages[idx % jobImages.length]} alt="Job" style={{width: '100%', height: 160, objectFit: 'cover', borderBottom: '1px solid #e3f2fd'}} />
                <div style={{padding: '1.2rem'}}>
                  <h3 style={{color: '#1976d2', fontSize: '1.3rem', marginBottom: '0.5rem'}}>{job.title}</h3>
                  <p style={{margin: '0.5rem 0', color: '#333'}}><strong>Company:</strong> {job.company_name}</p>
                  <p style={{margin: '0.5rem 0', color: '#555'}}><strong>Location:</strong> {job.candidate_required_location}</p>
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{display: 'inline-block', marginTop: '1rem', background: appliedJobs.includes(job.id) ? '#9e9e9e' : '#1976d2', color: '#fff', padding: '0.6rem 1.2rem', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold', boxShadow: '0 2px 8px #1976d211', pointerEvents: appliedJobs.includes(job.id) ? 'none' : 'auto', opacity: appliedJobs.includes(job.id) ? 0.7 : 1}}
                    onClick={() => logJobApply(job)}
                    aria-disabled={appliedJobs.includes(job.id)}
                  >
                    {appliedJobs.includes(job.id) ? 'Applied' : 'View & Apply'}
                  </a>
                </div>
                <span style={{position: 'absolute', top: 12, right: 12, background: '#388e3c', color: '#fff', borderRadius: 6, padding: '0.3rem 0.7rem', fontSize: '0.85rem', fontWeight: 'bold'}}>Remote</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

