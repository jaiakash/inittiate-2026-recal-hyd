import React, { useRef } from 'react';
import { eventPosters } from '../data.js';

export default function Posters({ onSelectPoster }) {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -scrollRef.current.clientWidth, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollRef.current.clientWidth, behavior: 'smooth' });
    }
  };

  return (
    <section id="posters" style={{ background: 'var(--paper)', borderTop: '1px solid var(--hair)', borderBottom: '1px solid var(--hair)', padding: '80px 0' }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Gallery &amp; Artwork</span>
          <h2>Event &amp; Campaign Posters</h2>
          <p>Official banners, agendas, venue maps, and cohort spotlights for iNITTiate 2026.</p>
        </div>

        {/* Horizontal Carousel */}
        <div style={{ position: 'relative', width: '100%', marginTop: '16px' }}>
          <button 
            onClick={scrollLeft}
            aria-label="Previous posters" 
            style={{
              position: 'absolute', left: '-16px', top: '50%', transform: 'translateY(-50%)', zIndex: 10,
              width: '38px', height: '38px', borderRadius: '50%', background: 'var(--navy)', color: 'var(--gold)',
              border: '1.5px solid var(--gold)', fontSize: '1rem', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 12px rgba(0,0,0,0.2)'
            }}
          >
            ❮
          </button>
          <button 
            onClick={scrollRight}
            aria-label="Next posters" 
            style={{
              position: 'absolute', right: '-16px', top: '50%', transform: 'translateY(-50%)', zIndex: 10,
              width: '38px', height: '38px', borderRadius: '50%', background: 'var(--navy)', color: 'var(--gold)',
              border: '1.5px solid var(--gold)', fontSize: '1rem', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 12px rgba(0,0,0,0.2)'
            }}
          >
            ❯
          </button>

          <div 
            ref={scrollRef}
            style={{
              display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', gap: '16px', overflowX: 'auto',
              overflowY: 'hidden', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', padding: '12px 4px 18px',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {eventPosters.map(poster => (
              <div 
                key={poster.id}
                className="poster-card"
                onClick={() => onSelectPoster(poster)}
                style={{
                  flex: '0 0 250px', width: '250px', minWidth: '250px', scrollSnapAlign: 'start',
                  borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--hair)', background: 'var(--paper)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ width: '100%', height: '200px', overflow: 'hidden', background: 'var(--navy-deep)', position: 'relative' }}>
                  <img 
                    src={poster.image} 
                    alt={poster.title} 
                    loading="lazy" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} 
                  />
                </div>
                <div style={{ padding: '8px 10px', textAlign: 'center' }}>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '0.85rem', color: 'var(--navy)', fontWeight: 600, margin: '0 0 6px 0', lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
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
      </div>
    </section>
  );
}
