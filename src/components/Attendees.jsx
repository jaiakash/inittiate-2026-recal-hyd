import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { registeredAttendees } from '../data.js';
import { asset } from '../utils/asset.js';

export default function Attendees({ onSelectAttendee }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDecade, setSelectedDecade] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState('all');

  const batches = useMemo(() => {
    const years = new Set(registeredAttendees.map(item => item.batch));
    return Array.from(years).sort((a, b) => b.localeCompare(a));
  }, []);

  // The roster is stored in registration order, which permanently parks the
  // chapter's own office bearers (who registered first) at the top. Shuffle it
  // so no one is favoured. Done once per page load rather than on every render,
  // so cards don't reshuffle underneath the reader while they search or filter.
  const shuffledAttendees = useMemo(() => {
    const list = [...registeredAttendees];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, []);

  const filteredAttendees = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return shuffledAttendees.filter(item => {
      const matchDecade = selectedDecade === 'all' || item.decade === selectedDecade;
      const matchBatch = selectedBatch === 'all' || item.batch === selectedBatch;
      const matchQuery = !query ||
        item.name.toLowerCase().includes(query) ||
        (item.role && item.role.toLowerCase().includes(query)) ||
        (item.batch && item.batch.includes(query)) ||
        (item.dept && item.dept.toLowerCase().includes(query)) ||
        (item.degree && item.degree.toLowerCase().includes(query)) ||
        (item.quote && item.quote.toLowerCase().includes(query));

      return matchDecade && matchBatch && matchQuery;
    })
    // Guests of honour / patron donors lead the roster, whatever the filter.
    // Array.prototype.sort is stable, so everyone else keeps the shuffled order.
    .sort((a, b) => (b.isDignitary === true) - (a.isDignitary === true));
  }, [shuffledAttendees, searchQuery, selectedDecade, selectedBatch]);

  const decades = ['all', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

  return (
    <section id="attendees" className="attendees-section">
      <div className="wrap">
        <Link to="/" className="back-to-home-link">← Back to home</Link>

        <div className="sec-head">
          <div className="head-with-badge">
            <div>
              <span className="eyebrow">iNITTiate 2026 Roster</span>
              <h2>Who's Attending</h2>
              <p>Connect with fellow REC &amp; NIT Trichy alumni who have registered for the Hyderabad flagship evening on 8 August. Open their profile to connect before the event.</p>
            </div>
            <div className="attendee-stats-pill">
              <span className="pulse-dot"></span>
              <span>{registeredAttendees.length}</span>
              <span className="lbl">Alumni Attending</span>
            </div>
          </div>
        </div>

        {/* Search & Decade Filter Bar */}
        <div className="attendee-controls">
          <div className="search-box-wrap">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Search by name, role, batch, department..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoComplete="off" 
            />
            {searchQuery && (
              <button className="clear-btn" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>

          <div className="decade-filter-chips">
            {decades.map(dec => (
              <button
                key={dec}
                className={`chip ${selectedDecade === dec ? 'active' : ''}`}
                onClick={() => setSelectedDecade(dec)}
              >
                {dec === 'all' ? 'All Batches' : dec}
              </button>
            ))}
          </div>

          <select
            className="batch-year-select"
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            aria-label="Filter by exact graduation year"
          >
            <option value="all">Any Graduation Year</option>
            {batches.map(year => (
              <option key={year} value={year}>Class of {year}</option>
            ))}
          </select>
        </div>

        <div className="attendee-results-meta">
          {filteredAttendees.length} attendee{filteredAttendees.length === 1 ? '' : 's'}
        </div>

        {/* Attendees Grid */}
        {filteredAttendees.length > 0 ? (
          <div className="attendees-grid">
            {filteredAttendees.map(item => {
              const initials = item.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
              const profileUrl = item.linkedin || `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(item.name + ' NIT Trichy')}`;
              // Not everyone is on LinkedIn — some supply another profile page,
              // so don't label their link (or its icon) as LinkedIn.
              const isLinkedIn = profileUrl.includes('linkedin.com');

              return (
                <div key={item.id} className={`attendee-card${item.isDignitary ? ' attendee-card-dignitary' : ''}`}>
                  <div className="attendee-card-top">
                    <div className="attendee-avatar-box">
                      {item.image ? (
                        <img
                          src={asset(item.image)}
                          alt={item.name}
                          className="attendee-avatar-img"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = `<div class="avatar-initials">${initials}</div>`;
                          }} 
                        />
                      ) : (
                        <div className="avatar-initials">{initials}</div>
                      )}
                    </div>
                    <span className="attendee-badge">{item.badge || 'CONFIRMED ATTENDEE'}</span>
                  </div>

                  <div className="attendee-card-body">
                    <h3 className="attendee-name">{item.name}</h3>
                    <div className="attendee-sub">
                      {[
                        item.degree || 'B.Tech',
                        item.dept && item.dept !== 'Other' ? item.dept : null,
                        `Class of ${item.batch}`,
                      ].filter(Boolean).join(' · ')}
                    </div>
                    {/* Only office bearers carry a real title; regular attendees
                        would otherwise just repeat the degree/batch line above. */}
                    {item.role && <div className="attendee-role">{item.role}</div>}
                    {item.quote ? (
                      <p className="attendee-quote">"{item.quote}"</p>
                    ) : item.hopingToFind ? (
                      <p className="attendee-seeking">
                        <span className="seeking-label">Hoping to find</span>
                        {item.hopingToFind}
                      </p>
                    ) : null}
                  </div>

                  <div className="attendee-card-footer">
                    <a
                      href={profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="attendee-linkedin-link"
                      onClick={(e) => e.stopPropagation()}
                      title={isLinkedIn
                        ? `Connect with ${item.name} on LinkedIn`
                        : `View ${item.name}'s profile`}
                    >
                      {isLinkedIn ? (
                        <svg className="linkedin-svg" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.46 1.46 0 1 0 0 2.92 1.46 1.46 0 0 0 0-2.92z"/>
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      )}
                      <span>{isLinkedIn ? 'LinkedIn' : 'Profile'}</span>
                    </a>
                    <button 
                      className="attendee-card-details-btn" 
                      onClick={() => onSelectAttendee(item)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="attendees-empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No registered attendees found</h3>
            <p>Try searching for another batch, department, or keyword.</p>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setSearchQuery(''); setSelectedDecade('all'); setSelectedBatch('all'); }}
            >
              Show All Attendees
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
