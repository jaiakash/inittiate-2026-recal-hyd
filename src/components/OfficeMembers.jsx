import React from 'react';
import { chapterOfficeMembers } from '../data.js';
import { asset } from '../utils/asset.js';

function OfficerCard({ officer }) {
  const linkedinUrl = officer.linkedin || `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(officer.name + ' NIT Trichy')}`;

  return (
    <div className="officer-card">
      <img className="officer-avatar" src={asset(officer.image)} alt={officer.name} loading="lazy" />
      <span className="officer-role">{officer.badge}</span>
      <h3 className="officer-name">{officer.name}</h3>
      <p className="officer-details">Class of {officer.gradYear} · {officer.degree}</p>
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="officer-linkedin-link"
        title={`Connect with ${officer.name} on LinkedIn`}
      >
        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.46 1.46 0 1 0 0 2.92 1.46 1.46 0 0 0 0-2.92z"/>
        </svg>
        <span>LinkedIn</span>
      </a>
    </div>
  );
}

export default function OfficeMembers() {
  return (
    <section id="office-bearers" style={{ background: 'var(--paper)', borderTop: '1px solid var(--hair)', borderBottom: '1px solid var(--hair)' }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Leadership</span>
          <h2>Office Bearers</h2>
          <p>The office bearers leading and serving the RECAL Hyderabad chapter. Reach out to any of them directly on LinkedIn.</p>
        </div>

        <div className="officers-grid" id="spotlights-grid">
          {chapterOfficeMembers.map(officer => <OfficerCard key={officer.id} officer={officer} />)}
        </div>
      </div>
    </section>
  );
}
