import React, { useState } from 'react';
import { registeredAttendees } from '../data.js';

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#mission', label: 'Mission' },
    { href: '#events', label: 'Events' },
    { href: '#attendees', label: `Attending`, badge: `${registeredAttendees.length}+` },
    { href: '#stories', label: 'Office Members' },
    { href: '#posters', label: 'Posters' },
    { href: '#involve', label: 'Get Involved' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top">
            <img src="images/inittiate_logo.png" alt="RECAL Hyderabad Emblem" className="nav-logo" />
            <span className="r">recal</span><span className="h">hyderabad</span>
            <span className="tag">NITT ALUMNI</span>
          </a>
          <nav>
            {navLinks.map(link => (
              <a key={link.href} href={link.href}>
                {link.label}
                {link.badge && <span className="nav-count-badge">{link.badge}</span>}
              </a>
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
              <a 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label} {link.badge ? `(${link.badge})` : ''}
              </a>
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
