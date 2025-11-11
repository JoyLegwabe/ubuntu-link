import React, { useState, useEffect, useContext } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { UserContext } from '../App';

export default function NotificationBell() {
  const user = useContext(UserContext);
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user || !user.uid) return;
    // Listen for notifications for this user
    const q = query(collection(db, 'notifications'), where('userId', '==', user.uid));
    const unsub = onSnapshot(q, (snapshot) => {
      setNotifications(snapshot.docs.map(doc => doc.data()));
    });
    return () => unsub();
  }, [user]);

  return (
    <div style={{position:'relative',display:'inline-block'}}>
  <button aria-label="Notifications" onClick={() => setOpen(o => !o)} style={{background:'none',border:'none',cursor:'pointer',fontSize:'1.5rem',color:'#1976d2',outline:'none'}} tabIndex={0}>
        🔔{notifications.length > 0 && <span style={{color:'#d32f2f',fontWeight:'bold',marginLeft:4}}>{notifications.length}</span>}
      </button>
      {open && (
        <div style={{position:'absolute',top:'2.5rem',right:0,background:'#fff',border:'1px solid #ccc',borderRadius:8,padding:'1rem',minWidth:220,zIndex:10,boxShadow:'0 2px 8px #e3e3e3'}}>
          <h4 style={{margin:'0 0 0.5rem 0',color:'#1976d2'}}>Notifications</h4>
          {notifications.length === 0 ? <p style={{color:'#888'}}>No new notifications.</p> : (
            <ul style={{listStyle:'none',padding:0}}>
              {notifications.map((n,i) => (
                <li key={i} style={{marginBottom:'0.7rem'}}>
                  <strong>{n.title || 'Update'}</strong><br/>
                  <span style={{fontSize:'0.95rem'}}>{n.message}</span><br/>
                  <span style={{fontSize:'0.85rem',color:'#888'}}>{n.timestamp && n.timestamp.seconds ? new Date(n.timestamp.seconds*1000).toLocaleString() : ''}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
