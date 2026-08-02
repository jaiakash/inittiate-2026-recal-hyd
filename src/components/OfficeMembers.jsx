import React from 'react';

export default function OfficeMembers() {
  const officers = [
    { name: 'Nishant Killedar', role: 'PRESIDENT', details: 'Class of 1999 · B.E', img: 'images/office-bearers/Nishant.png' },
    { name: 'Durai Praveen (DP)', role: 'GENERAL SECRETARY', details: 'Class of 2010 · B.Tech', img: 'images/office-bearers/Durai.png' },
    { name: 'Shantimohan', role: 'VICE PRESIDENT', details: 'Class of 1974 · B.E', img: 'images/office-bearers/Shantimohan .png' },
    { name: 'Vignesh Kadirvel', role: 'TREASURER', details: 'Class of 1999 · B.E', img: 'images/office-bearers/Vignesh.png' },
    { name: 'Ravichandran Rajagopal', role: 'VICE PRESIDENT', details: 'Class of 1984 · B.E', img: 'images/office-bearers/Ravichandran.png' },
    { name: 'Arpita Gupta', role: 'JOINT SECRETARY', details: 'Class of 2021 · PhD', img: 'images/office-bearers/Arpita.png' },
    { name: 'Akash Jaiswal', role: 'JOINT SECRETARY', details: 'Class of 2024 · B.Tech', img: 'images/office-bearers/Akash.png' },
  ];

  return (
    <section id="stories" style={{ background: 'var(--paper)', borderTop: '1px solid var(--hair)', borderBottom: '1px solid var(--hair)' }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Leadership</span>
          <h2>Office Members</h2>
          <p>The office bearers leading and serving the RECAL Hyderabad chapter.</p>
        </div>

        <div className="officers-pairs-container" id="spotlights-grid">
          <div className="officers-pair-row">
            <div className="officer-card">
              <img className="officer-avatar" src={officers[0].img} alt={officers[0].name} loading="lazy" />
              <span className="officer-role">{officers[0].role}</span>
              <h3 className="officer-name">{officers[0].name}</h3>
              <p className="officer-details">{officers[0].details}</p>
            </div>
            <div className="officer-card">
              <img className="officer-avatar" src={officers[1].img} alt={officers[1].name} loading="lazy" />
              <span className="officer-role">{officers[1].role}</span>
              <h3 className="officer-name">{officers[1].name}</h3>
              <p className="officer-details">{officers[1].details}</p>
            </div>
          </div>

          <div className="officers-pair-row">
            <div className="officer-card">
              <img className="officer-avatar" src={officers[2].img} alt={officers[2].name} loading="lazy" />
              <span className="officer-role">{officers[2].role}</span>
              <h3 className="officer-name">{officers[2].name}</h3>
              <p className="officer-details">{officers[2].details}</p>
            </div>
            <div className="officer-card">
              <img className="officer-avatar" src={officers[3].img} alt={officers[3].name} loading="lazy" />
              <span className="officer-role">{officers[3].role}</span>
              <h3 className="officer-name">{officers[3].name}</h3>
              <p className="officer-details">{officers[3].details}</p>
            </div>
          </div>

          <div className="officers-pair-row">
            <div className="officer-card">
              <img className="officer-avatar" src={officers[4].img} alt={officers[4].name} loading="lazy" />
              <span className="officer-role">{officers[4].role}</span>
              <h3 className="officer-name">{officers[4].name}</h3>
              <p className="officer-details">{officers[4].details}</p>
            </div>
            <div className="officer-card">
              <img className="officer-avatar" src={officers[5].img} alt={officers[5].name} loading="lazy" />
              <span className="officer-role">{officers[5].role}</span>
              <h3 className="officer-name">{officers[5].name}</h3>
              <p className="officer-details">{officers[5].details}</p>
            </div>
          </div>

          <div className="officers-single-row">
            <div className="officer-card">
              <img className="officer-avatar" src={officers[6].img} alt={officers[6].name} loading="lazy" />
              <span className="officer-role">{officers[6].role}</span>
              <h3 className="officer-name">{officers[6].name}</h3>
              <p className="officer-details">{officers[6].details}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
