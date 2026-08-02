import React from 'react';
import { Link } from 'react-router-dom';
import { eventPosters } from '../data.js';
import { asset } from '../utils/asset.js';

export default function PostersTeaser() {
  const preview = eventPosters.slice(0, 4);

  return (
    <section id="posters" className="teaser-section" style={{ background: 'var(--paper)', borderTop: '1px solid var(--hair)', borderBottom: '1px solid var(--hair)' }}>
      <div className="wrap">
        <div className="teaser-card">
          <div className="teaser-copy">
            <span className="eyebrow">Gallery &amp; Artwork</span>
            <h2>Event &amp; Campaign Posters</h2>
            <p>Official banners, agendas, venue maps, and cohort spotlights for iNITTiate 2026.</p>
            <Link to="/posters" className="btn btn-red">
              View All Posters →
            </Link>
          </div>

          <div className="teaser-poster-thumbs">
            {preview.map(poster => (
              <Link to="/posters" key={poster.id} className="teaser-poster-thumb">
                <img src={asset(poster.image)} alt={poster.title} loading="lazy" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
