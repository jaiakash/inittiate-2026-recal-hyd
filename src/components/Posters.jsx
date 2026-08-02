import React from 'react';
import { Link } from 'react-router-dom';
import { eventPosters } from '../data.js';
import { asset } from '../utils/asset.js';

export default function Posters({ onSelectPoster }) {
  return (
    <section id="posters" style={{ background: 'var(--paper)', borderTop: '1px solid var(--hair)', borderBottom: '1px solid var(--hair)', padding: '80px 0' }}>
      <div className="wrap">
        <Link to="/" className="back-to-home-link">← Back to home</Link>

        <div className="sec-head">
          <span className="eyebrow">Gallery &amp; Artwork</span>
          <h2>Event &amp; Campaign Posters</h2>
          <p>Official banners, agendas, venue maps, and cohort spotlights for iNITTiate 2026.</p>
        </div>

        <div className="posters-grid">
          {eventPosters.map(poster => (
            <div
              key={poster.id}
              className="poster-card"
              onClick={() => onSelectPoster(poster)}
            >
              <div style={{ width: '100%', height: '200px', overflow: 'hidden', background: 'var(--navy-deep)', position: 'relative' }}>
                <img
                  src={asset(poster.image)}
                  alt={poster.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                />
              </div>
              <div style={{ padding: '8px 10px', textAlign: 'center' }}>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '0.85rem', color: 'var(--navy)', fontWeight: 600, margin: '0 0 6px 0', lineHeight: 1.2 }}>
                  {poster.title}
                </h3>
                <button className="view-full-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', fontWeight: 600, color: '#fff', background: 'var(--navy)', border: 'none', padding: '5px 14px', borderRadius: '16px', cursor: 'pointer' }}>
                  🔍 View Full Image
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
