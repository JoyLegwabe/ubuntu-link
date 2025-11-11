
import React, { useContext, useState, useEffect } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, addDoc, serverTimestamp, getDocs, query, where, deleteDoc } from 'firebase/firestore';
import { UserContext } from '../App';

const bursaries = [
  {
    name: 'South African Weather Service (SAWS) Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/south-african-weather-service-saws-bursary',
    description: 'Limited bursaries for Weather Observers, Meteorological, Environmental, and Technology Studies.'
  },
  {
    name: 'Thasasa Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/thasasa-bursary-applications-open',
    description: 'Tuition support, mentorship, and career development for engineering and accounting.'
  },
  {
    name: 'City Of Joburg 2026 Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/city-of-joburg-2026-bursary',
    description: '200 bursaries for Johannesburg youth, R40,000/year for full-time undergraduate studies.'
  },
  {
    name: 'Amazon Web Services Skills Development Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/amazon-bursary-web-services-skills-development-bursary',
    description: 'Full cost bursaries for Commerce, Engineering, Computer Science, and IT.'
  },
  {
    name: 'INSETA ISSF Student Bursaries',
    url: 'https://www.bursariesportal.co.za/bursary/directory/inseta-issf-student-bursaries-for-2026',
    description: 'Bursaries for insurance, finance, accounting, risk management, and economics.'
  },
  {
    name: 'Auditor-General of South Africa (AGSA) Bursaries',
    url: 'https://www.bursariesportal.co.za/bursary/directory/auditor-general-of-south-africa-agsa-bursaries-2025',
    description: 'For Chartered Accountancy studies (BCom Accounting CA stream, etc.).'
  },
  {
    name: 'City Of Cape Town 2026 Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/city-of-cape-town-2026-bursary-applications-are-open',
    description: 'Bursaries for scarce skills categories in Cape Town.'
  },
  {
    name: 'Volkswagen 2026 Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/volkswagen-2026-bursary',
    description: 'Comprehensive bursaries for full-time students at accredited SA institutions.'
  },
  {
    name: 'Department of Forestry, Fisheries and the Environment (DFFE) Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/department-of-forestry-fisheries-and-the-environment-dffe-bursary',
    description: 'For disadvantaged individuals and people with disabilities in environmental fields.'
  },
  {
    name: 'Teta Seta Learner Bursaries',
    url: 'https://www.bursariesportal.co.za/bursary/directory/teta-seta-learner-bursaries-for-2026',
    description: 'Transport Education Training Authority bursaries for emerging industry needs.'
  },
  {
    name: 'Sappi Engineering Bursary',
    url: 'https://www.bursariesportal.co.za/bursary/directory/sappi-engineering-bursary',
    description: 'Engineering and Forestry Science degrees at SA universities.'
  },
  {
    name: 'Transnet Bursary Scheme',
    url: 'https://www.bursariesportal.co.za/bursary/directory/transnet-bursary-scheme-2026',
    description: 'For top-performing learners under 25 in critical skills fields.'
  },
  {
    name: 'CSIR-Sasol Foundation Bursary Programme',
    url: 'https://www.bursariesportal.co.za/bursary/directory/csir-sasol-foundation-bursary-programme-2026',
    description: 'For science, engineering, and technology studies.'
  },
  {
    name: 'Masakh’iSizwe Bursary Programme',
    url: 'https://www.bursariesportal.co.za/bursary/directory/masakhisizwe-bursary-programme-3',
    description: 'For engineering and built environment studies in Western Cape.'
  },
  {
    name: 'Rio Tinto RBM Bursaries',
    url: 'https://www.bursariesportal.co.za/bursary/directory/rio-tinto-rbm-bursaries',
    description: 'For engineering and environmental science studies.'
  },
  {
    name: 'Funza Lushaka Bursary',
    url: 'https://www.bursariesportal.co.za/2026-funza-lushaka-bursary-applications-now-open',
    description: 'For teaching studies, 2026 applications now open.'
  },
];

function Scholarships() {
  const user = useContext(UserContext);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    if (!user || !user.uid) {
      console.warn('User or user.uid is undefined, cannot add bookmark');
      return;
    }
    const q = query(collection(db, 'bookmarks'), where('userId', '==', user.uid), where('type', '==', 'bursary'));
    getDocs(q).then(snapshot => {
      setBookmarks(snapshot.docs.map(doc => doc.data().itemId));
    });
  }, [user]);

  async function toggleBookmark(bursaryName) {
  if (!user || !user.uid) return;
    const bookmarkRef = collection(db, 'bookmarks');
    if (bookmarks.includes(bursaryName)) {
      // Remove bookmark
      const q = query(bookmarkRef, where('userId', '==', user.uid), where('itemId', '==', bursaryName), where('type', '==', 'bursary'));
      const snapshot = await getDocs(q);
      snapshot.forEach(doc => deleteDoc(doc.ref));
      setBookmarks(bookmarks.filter(id => id !== bursaryName));
    } else {
      // Add bookmark
      await addDoc(bookmarkRef, {
        userId: user.uid,
        itemId: bursaryName,
        type: 'bursary',
        time: serverTimestamp()
      });
      setBookmarks([...bookmarks, bursaryName]);
    }
  }

  const logBursaryView = async (bursary) => {
    try {
      await addDoc(collection(db, 'activities'), {
        type: 'view_bursary',
        bursary: bursary.name,
        bursaryUrl: bursary.url,
        userId: user?.uid || 'guest',
        email: user?.email || '',
        timestamp: serverTimestamp(),
      });
    } catch (err) {
      // Optionally handle/log error
    }
  };

  const categories = [
    'Engineering', 'Accounting', 'Science', 'IT', 'Environment', 'Teaching', 'Transport', 'General'
  ];

  function getCategory(bursary) {
    const name = bursary.name.toLowerCase();
    if (name.includes('engineer')) return 'Engineering';
    if (name.includes('account')) return 'Accounting';
    if (name.includes('science') || name.includes('sappi') || name.includes('csir')) return 'Science';
    if (name.includes('it') || name.includes('computer')) return 'IT';
    if (name.includes('environment') || name.includes('forestry')) return 'Environment';
    if (name.includes('teach') || name.includes('funza')) return 'Teaching';
    if (name.includes('transport') || name.includes('teta')) return 'Transport';
    return 'General';
  }

  const filtered = bursaries.filter(b =>
    (!search || b.name.toLowerCase().includes(search.toLowerCase()) || b.description.toLowerCase().includes(search.toLowerCase())) &&
    (!category || getCategory(b) === category)
  );

  return (
    <main style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <h1 style={{ color: '#1976d2' }}>Bursary Opportunities</h1>
      <div style={{ background: '#e3f2fd', border: '1px solid #90caf9', borderRadius: 8, padding: '2rem', margin: '2rem 0' }}>
        <h2 style={{ color: '#1976d2', marginBottom: '1rem' }}>Browse the latest bursaries available for South African youth:</h2>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search bursaries..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: '0.7rem', borderRadius: 8, border: '1px solid #90caf9', flex: '1 1 200px' }}
            aria-label="Search bursaries"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={{ padding: '0.7rem', borderRadius: 8, border: '1px solid #90caf9', flex: '1 1 160px' }}
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filtered.map((bursary, idx) => (
            <li key={idx} style={{ marginBottom: '1.5rem', background: '#fff', borderRadius: 6, boxShadow: '0 2px 8px #e3e3e3', padding: '1rem', position: 'relative' }}>
              <a
                href={bursary.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1976d2', fontWeight: 'bold', fontSize: '1.1rem', textDecoration: 'underline' }}
                onClick={() => logBursaryView(bursary)}
              >
                {bursary.name}
              </a>
              <span style={{ marginLeft: 8, fontSize: '0.95rem', color: '#388e3c', fontWeight: 'bold' }}>{getCategory(bursary)}</span>
              <p style={{ margin: '0.5rem 0 0', color: '#333' }}>{bursary.description}</p>
              {user && (
                <button
                  onClick={() => toggleBookmark(bursary.name)}
                  style={{position:'absolute',top:12,right:12,background:bookmarks.includes(bursary.name)?'#ffb300':'#e0e0e0',color:'#333',padding:'0.4rem 0.8rem',borderRadius:8,border:'none',fontWeight:'bold',cursor:'pointer'}}
                  aria-label={bookmarks.includes(bursary.name)?'Remove bookmark':'Add bookmark'}
                >
                  {bookmarks.includes(bursary.name)?'Bookmarked':'Bookmark'}
                </button>
              )}
            </li>
          ))}
        </ul>
        <p style={{ fontSize: '1.1rem', color: '#333', marginTop: '2rem' }}>
          For more, visit <a href="https://www.bursariesportal.co.za/" target="_blank" rel="noopener noreferrer" style={{ color: '#1976d2', textDecoration: 'underline', fontWeight: 'bold' }}>bursariesportal.co.za</a> for current listings.
        </p>
      </div>
    </main>
  );
}

export default Scholarships;
