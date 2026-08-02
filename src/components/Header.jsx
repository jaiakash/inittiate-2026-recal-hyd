import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { registeredAttendees } from '../data.js';
import { asset } from '../utils/asset.js';

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navLinks = [
    { to: '/#about', label: 'About' },
    { to: '/#mission', label: 'Mission' },
    { to: '/#events', label: 'Events' },
    { to: '/attendee', label: `Attending`, badge: `${registeredAttendees.length}+` },
    { to: '/#stories', label: 'Office Members' },
    { to: '/posters', label: 'Posters' },
    { to: '/#involve', label: 'Get Involved' },
    { to: '/#contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <Link className="brand" to="/#top">
            <img src={asset('images/inittiate_logo.png')} alt="RECAL Hyderabad Emblem" className="nav-logo" />
            <span className="r">recal</span><span className="h">hyderabad</span>
            <span className="tag">NITT ALUMNI</span>
          </Link>
          <nav>
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}>
                {link.label}
                {link.badge && <span className="nav-count-badge">{link.badge}</span>}
              </Link>
            ))}
            <a
              href="https://docs.google.com/forms/d/1KJfDBrYEYG8kIx08cXtCIjT6leWImEtrncqH2d901q4/preview"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red btn-sm"
            >
              Register
            </a>
          </nav>
          <button
            className="navtoggle"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <>
          <div className="mobile-nav-overlay" style={{ display: 'block' }} onClick={() => setIsMobileOpen(false)} />
          <div className="mobile-nav-drawer open">
            <button className="close-btn" onClick={() => setIsMobileOpen(false)}>✕</button>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label} {link.badge ? `(${link.badge})` : ''}
              </Link>
            ))}
            <a
              href="https://docs.google.com/forms/d/1KJfDBrYEYG8kIx08cXtCIjT6leWImEtrncqH2d901q4/preview"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red"
              style={{ marginTop: '10px' }}
            >
              Register for iNITTiate 2026
            </a>
          </div>
        </>
      )}
    </>
  );
}
