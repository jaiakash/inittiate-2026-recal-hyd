import React from 'react';
import { registrationFormUrl } from '../data.js';
import { asset } from '../utils/asset.js';

export default function AttendeeModal({ attendee, onClose }) {
  if (!attendee) return null;

  const posterImg = asset(attendee.image || 'images/inittiate_logo.png');
  const profileUrl = attendee.linkedin || `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(attendee.name + ' NIT Trichy')}`;
  // Some attendees supply a non-LinkedIn profile page instead.
  const isLinkedIn = profileUrl.includes('linkedin.com');

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2 style={{ marginBottom: '12px', fontSize: '1.8rem' }}>
          {attendee.name} (Class of {attendee.batch})
        </h2>

        <div>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <img 
              src={posterImg} 
              alt={`${attendee.name} Profile`} 
              style={{ width: '100%', maxHeight: '420px', objectFit: 'contain', borderRadius: '12px', border: '1px solid var(--hair)', background: '#000' }} 
              onError={(e) => { e.target.onerror = null; e.target.src = asset('images/inittiate_logo.png'); }}
            />
          </div>

          <div style={{ background: 'var(--bg)', border: '1px solid var(--hair)', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
            <span className="eyebrow" style={{ color: 'var(--red)', fontSize: '0.72rem' }}>{attendee.badge || 'CONFIRMED ATTENDEE'}</span>
            <h3 style={{ color: 'var(--navy)', marginTop: '4px' }}>
              {attendee.role ? `${attendee.name} — ${attendee.role}` : attendee.name}
            </h3>
            <p style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '0.88rem', marginTop: '4px' }}>
              {[attendee.degree, attendee.dept && attendee.dept !== 'Other' ? attendee.dept : null, `Class of ${attendee.batch}`].filter(Boolean).join(' · ')}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div style={{ background: 'var(--paper)', border: '1px solid var(--hair)', borderRadius: '8px', padding: '12px' }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.12em', display: 'block' }}>Brings to the table</span>
              <b style={{ color: 'var(--navy)', fontSize: '0.95rem' }}>{attendee.bringsToTable}</b>
            </div>
            <div style={{ background: 'var(--paper)', border: '1px solid var(--hair)', borderRadius: '8px', padding: '12px' }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.12em', display: 'block' }}>Hoping to find</span>
              <b style={{ color: 'var(--navy)', fontSize: '0.95rem' }}>{attendee.hopingToFind}</b>
            </div>
          </div>

          {attendee.quote && (
            <p style={{ fontStyle: 'italic', color: '#4a4634', borderLeft: '3px solid var(--red)', paddingLeft: '12px', margin: '0 0 16px 0' }}>
              "{attendee.quote}"
            </p>
          )}

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', borderColor: isLinkedIn ? '#0a66c2' : 'var(--navy)', color: isLinkedIn ? '#0a66c2' : 'var(--navy)', marginBottom: '12px' }}
          >
            {isLinkedIn ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.46 1.46 0 1 0 0 2.92 1.46 1.46 0 0 0 0-2.92z"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            )}
            {isLinkedIn ? 'Connect on LinkedIn Profile' : 'View Profile'}
          </a>

          <a 
            href={registrationFormUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-red" 
            style={{ width: '100%', textAlign: 'center' }}
          >
            Register for iNITTiate 2026 →
          </a>
        </div>
      </div>
    </div>
  );
}
