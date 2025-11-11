import React, { useState, useContext } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { UserContext } from '../App';
import BotAnimation from '../components/BotAnimation';
import jsPDF from 'jspdf';

function ResumeBuilder() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    skills: '',
    summary: ''
  });
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I am your AI Resume Bot 🤖. Ready to build a professional resume? Let’s start with your full name.' }
  ]);
  const [resumeReady, setResumeReady] = useState(false);
  const user = useContext(UserContext);

  // Simple AI enhancement logic
  function enhanceResume(form) {
    // AI logic: create a professional summary based on experience and skills
    let exp = form.experience.trim();
    let skillsArr = form.skills.split(',').map(s => s.trim()).filter(Boolean);
    let mainSkill = skillsArr[0] || 'various skills';
    let yearsMatch = exp.match(/(\d+)\s*(years|yrs)/i);
    let years = yearsMatch ? yearsMatch[1] : '';
    let jobTitleMatch = exp.match(/([A-Za-z ]+) at/i);
    let jobTitle = jobTitleMatch ? jobTitleMatch[1].trim() : '';
    let summary = form.summary;
    if (!summary) {
      summary = `Results-driven${years ? ` professional with ${years} years of experience` : ''}${jobTitle ? ` as ${jobTitle}` : ''}, skilled in ${mainSkill}. Adept at leveraging expertise to deliver value and drive success.`;
    }
    return {
      ...form,
      summary
    };
  }

  function handleUserInput(e) {
    e.preventDefault();
    const value = e.target.elements[0].value.trim();
    if (!value) return;
    let nextStep = step + 1;
    let nextForm = { ...form };
    let nextMessages = [...messages, { from: 'user', text: value }];
    if (step === 0) {
      nextForm.name = value;
      nextMessages.push({ from: 'bot', text: `Great, ${value}! What's your email address?` });
    } else if (step === 1) {
      nextForm.email = value;
      nextMessages.push({ from: 'bot', text: 'And your phone number?' });
    } else if (step === 2) {
      nextForm.phone = value;
      nextMessages.push({ from: 'bot', text: 'Tell me about your education (e.g., degree, school, year).' });
    } else if (step === 3) {
      nextForm.education = value;
      nextMessages.push({ from: 'bot', text: 'Briefly describe your work experience.' });
    } else if (step === 4) {
      nextForm.experience = value;
      nextMessages.push({ from: 'bot', text: 'List your top skills (comma separated).' });
    } else if (step === 5) {
      nextForm.skills = value;
      nextMessages.push({ from: 'bot', text: 'Would you like to add a short professional summary? (Or type "skip")' });
    } else if (step === 6) {
      nextForm.summary = value.toLowerCase() === 'skip' ? '' : value;
      nextMessages.push({ from: 'bot', text: 'Awesome! Your resume is ready. Click below to download.' });
      setResumeReady(true);
    }
    setForm(nextForm);
    setMessages(nextMessages);
    setStep(nextStep);
  }

  async function handleDownload() {
    const enhanced = enhanceResume(form);
    const doc = new jsPDF();
    // Header
    doc.setFillColor(25, 118, 210);
    doc.rect(0, 0, 210, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text(enhanced.name, 15, 20);
    doc.setFontSize(12);
    doc.text(`Email: ${enhanced.email}   |   Phone: ${enhanced.phone}`, 15, 27);

    // Section divider
    doc.setDrawColor(25, 118, 210);
    doc.setLineWidth(0.7);
    doc.line(15, 34, 195, 34);

    // Summary
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(15);
    doc.text('Professional Summary', 15, 42);
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(enhanced.summary, 170), 15, 48);

    // Education
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(15);
    doc.text('Education', 15, 62);
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(enhanced.education, 170), 15, 68);

    // Experience
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(15);
    doc.text('Experience', 15, 82);
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(enhanced.experience, 170), 15, 88);

    // Skills
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(15);
    doc.text('Skills', 15, 102);
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(enhanced.skills, 170), 15, 108);

    // Footer line
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.3);
    doc.line(15, 280, 195, 280);

    doc.save(`${enhanced.name.replace(/\s+/g, '_')}_Resume.pdf`);

    // Log resume download activity
    if (user) {
      await addDoc(collection(db, 'activities'), {
        user: user.name,
        action: 'Downloaded resume',
        time: serverTimestamp()
      });
    }
  }

  return (
    <main style={{padding: '2rem', maxWidth: 900, margin: '0 auto'}}>
      <h1 style={{color: '#1976d2', fontSize: '2rem'}}>Resume Builder Chatbot</h1>
      <BotAnimation />
      <section style={{background: '#e3f2fd', borderRadius: 12, padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 8px #1976d211'}}>
        <h2 style={{color: '#1976d2'}}>AI Resume Chatbot</h2>
        <div style={{maxHeight: 320, overflowY: 'auto', marginBottom: '1rem', background: '#fff', borderRadius: 8, padding: '1rem', boxShadow: '0 2px 8px #1976d211'}}>
          {messages.map((msg, i) => (
            <div key={i} style={{textAlign: msg.from === 'bot' ? 'left' : 'right', marginBottom: 8}}>
              <span style={{
                display: 'inline-block',
                background: msg.from === 'bot' ? '#1976d2' : '#388e3c',
                color: '#fff',
                borderRadius: 16,
                padding: '0.5rem 1rem',
                fontSize: '1rem',
                maxWidth: '80%',
                boxShadow: '0 2px 8px #1976d211'
              }}>{msg.text}</span>
            </div>
          ))}
        </div>
        {!resumeReady ? (
          <form onSubmit={handleUserInput} style={{display: 'flex', gap: '1rem'}}>
            <input type="text" autoFocus placeholder="Type your answer..." style={{flex: 1, padding: '0.7rem', borderRadius: 8, border: '1px solid #ccc'}} />
            <button type="submit" style={{background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7rem 1.5rem', fontSize: '1rem'}}>Send</button>
          </form>
        ) : (
          <button onClick={handleDownload} style={{background: '#388e3c', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7rem 1.5rem', fontSize: '1rem', marginTop: '1rem'}}>Download Resume (PDF)</button>
        )}
      </section>
      <section style={{background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px #1976d211'}}>
        <h2 style={{color: '#1976d2'}}>Resume Tips</h2>
        <ul style={{fontSize: '1.1rem'}}>
          <li>Use action verbs to describe your achievements.</li>
          <li>Quantify results (e.g., "Increased sales by 20%").</li>
          <li>Customize for each job application.</li>
        </ul>
      </section>
    </main>
)}

export default ResumeBuilder;
