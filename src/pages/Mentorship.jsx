import React from 'react';

export default function Mentorship() {
  return (
    <main style={{padding: '2rem', maxWidth: 1000, margin: '0 auto'}}>
      <h1 style={{color: '#1976d2', fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', fontWeight: 'bold'}}>Mentorship Portal</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '2rem',
        padding: '0 1rem'
      }}>
        <div style={{position: 'relative', overflow: 'hidden', borderRadius: 16, boxShadow: '0 4px 16px #1976d222', transition: 'transform 0.2s', background: '#fff'}}>
          <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80" alt="Mentorship" style={{width: '100%', height: 220, objectFit: 'cover', display: 'block', transition: 'transform 0.3s'}} />
          <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(25, 118, 210, 0.85)', color: '#fff', padding: '0.7rem 1rem', fontWeight: 'bold', fontSize: '1.1rem', letterSpacing: '1px'}}>Mentorship</div>
        </div>
        <div style={{position: 'relative', overflow: 'hidden', borderRadius: 16, boxShadow: '0 4px 16px #1976d222', transition: 'transform 0.2s', background: '#fff', marginTop: '2rem'}}>
          <img src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=400&q=80" alt="Teamwork" style={{width: '100%', height: 220, objectFit: 'cover', display: 'block', transition: 'transform 0.3s'}} />
          <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(56, 142, 60, 0.85)', color: '#fff', padding: '0.7rem 1rem', fontWeight: 'bold', fontSize: '1.1rem', letterSpacing: '1px'}}>Teamwork</div>
        </div>
        <div style={{position: 'relative', overflow: 'hidden', borderRadius: 16, boxShadow: '0 4px 16px #1976d222', transition: 'transform 0.2s', background: '#fff', marginTop: '4rem'}}>
          <img src="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80" alt="Guidance" style={{width: '100%', height: 220, objectFit: 'cover', display: 'block', transition: 'transform 0.3s'}} />
          <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(251, 192, 45, 0.85)', color: '#333', padding: '0.7rem 1rem', fontWeight: 'bold', fontSize: '1.1rem', letterSpacing: '1px'}}>Guidance</div>
        </div>
      </div>
      <section style={{background: '#e3f2fd', borderRadius: 12, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 8px #1976d211'}}>
        <h2 style={{color: '#1976d2'}}>How to Apply for Jobs</h2>
        <ol style={{fontSize: '1.1rem'}}>
          <li>Research companies and roles that match your skills.</li>
          <li>Tailor your resume and cover letter for each application.</li>
          <li>Follow application instructions carefully.</li>
          <li>Track your applications and follow up professionally.</li>
        </ol>
      </section>
      <section style={{background: '#fff', borderRadius: 12, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 8px #1976d211'}}>
        <h2 style={{color: '#1976d2'}}>Resume Building Tips</h2>
        <ul style={{fontSize: '1.1rem'}}>
          <li>Highlight achievements, not just duties.</li>
          <li>Use clear, professional formatting.</li>
          <li>Include relevant skills and certifications.</li>
          <li>Keep it concise—1-2 pages max.</li>
        </ul>
      </section>
      <section style={{background: '#e3f2fd', borderRadius: 12, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 8px #1976d211'}}>
        <h2 style={{color: '#1976d2'}}>Interview Preparation</h2>
        <ul style={{fontSize: '1.1rem'}}>
          <li>Practice common interview questions.</li>
          <li>Dress professionally and arrive early.</li>
          <li>Be confident and authentic.</li>
          <li>Prepare questions for the interviewer.</li>
        </ul>
      </section>
      <section style={{background: '#fff', borderRadius: 12, padding: '2rem', boxShadow: '0 2px 8px #1976d211', marginBottom: '2rem'}}>
        <h2 style={{color: '#1976d2', marginBottom: '1rem', textAlign: 'center'}}>Mentorship Videos</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          justifyContent: 'center',
          alignItems: 'start',
        }}>
          <div>
            <iframe width="100%" height="225" src="https://www.youtube.com/embed/ZXsQAXx_ao0" title="How to Apply for Jobs" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <p style={{marginTop: '0.5rem', color: '#1976d2', fontWeight: 'bold', textAlign: 'center'}}></p>
          </div>
          <div>
            <iframe width="100%" height="225" src="https://www.youtube.com/embed/1hHMwLxN6EM" title="Resume Building Tips" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <p style={{marginTop: '0.5rem', color: '#1976d2', fontWeight: 'bold', textAlign: 'center'}}></p>
          </div>
        </div>
      </section>
      <section style={{background: '#fffde7', borderRadius: 12, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 8px #fbc02d44'}}>
        <h2 style={{color: '#fbc02d', marginBottom: '1rem'}}>Quick Mentorship Tips</h2>
        <ul style={{fontSize: '1.08rem', color: '#333', marginLeft: '1rem'}}>
          <li>Connect with professionals on LinkedIn and ask for advice.</li>
          <li>Join online communities and forums in your field.</li>
          <li>Attend webinars and workshops for networking.</li>
          <li>Seek feedback on your resume and interview skills.</li>
          <li>Stay positive and persistent in your job search.</li>
        </ul>
      </section>
    </main>
  );
}
