import React from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../utils/asset.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <div className="brand">
              <img src={asset('images/inittiate_logo.png')} alt="RECAL Hyderabad Logo" className="nav-logo" />
              <span className="r" style={{ color: 'var(--red)' }}>recal</span><span className="h" style={{ color: '#fff' }}>hyderabad</span>
            </div>
            <p>The Hyderabad chapter of the REC &amp; NIT Trichy alumni network. Trichy roots, Hyderabad home.</p>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              <li><Link to="/#about">About</Link></li>
              <li><Link to="/#events">Events</Link></li>
              <li><Link to="/attendee">Attending</Link></li>
              <li><Link to="/#office-bearers">Office Bearers</Link></li>
              <li><Link to="/posters">Posters</Link></li>
            </ul>
          </div>
          <div>
            <h5>Get Involved</h5>
            <ul>
              <li><Link to="/#involve">Volunteer</Link></li>
              <li><Link to="/#involve">Mentor</Link></li>
              <li><Link to="/#involve">Contribute</Link></li>
            </ul>
          </div>
          <div>
            <h5>Network</h5>
            <ul>
              <li><a href="https://www.nittrichyalumni.org" target="_blank" rel="noopener noreferrer">Alumni Association ↗</a></li>
              <li><a href="https://www.nitt.edu" target="_blank" rel="noopener noreferrer">NIT Trichy ↗</a></li>
              <li><a href="mailto:recal.hyderabad.nitt@gmail.com">Email Us</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 RECAL Hyderabad Chapter · NIT Trichy Alumni.</span>
          <span>Built by chapter committee.</span>
        </div>
      </div>
    </footer>
  );
}
