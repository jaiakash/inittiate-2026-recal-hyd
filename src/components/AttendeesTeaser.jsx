import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { registeredAttendees } from '../data.js';
import { asset } from '../utils/asset.js';

export default function AttendeesTeaser() {
  // Same reasoning as the full roster: taking the first 8 in registration order
  // would always showcase the chapter's own office bearers. Pick a random 8
  // instead, settled once per page load.
  const preview = useMemo(() => {
    const list = [...registeredAttendees];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, 8);
  }, []);
  const remaining = registeredAttendees.length - preview.length;

  return (
    <section id="attendees" className="teaser-section">
      <div className="wrap">
        <div className="teaser-card">
          <div className="teaser-copy">
            <span className="eyebrow">iNITTiate 2026 Roster</span>
            <h2>Who's Attending</h2>
            <p>Connect with fellow REC &amp; NIT Trichy alumni who have registered for the Hyderabad flagship evening on 8 August. Search by name, batch, or department, and connect on LinkedIn before the event.</p>
            <Link to="/attendee" className="btn btn-red">
              View Full Attendee List →
            </Link>
          </div>

          <div className="teaser-avatar-stack">
            {preview.map(item => {
              const initials = item.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
              return (
                <div key={item.id} className="teaser-avatar" title={item.name}>
                  {item.image ? (
                    <img
                      src={asset(item.image)}
                      alt={item.name}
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
              );
            })}
            {remaining > 0 && (
              <Link to="/attendee" className="teaser-avatar teaser-avatar-more">
                +{remaining}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
