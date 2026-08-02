import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <div className="brand">
              <img src="images/inittiate_logo.png" alt="RECAL Hyderabad Logo" className="nav-logo" />
              <span className="r" style={{ color: 'var(--red)' }}>recal</span><span className="h" style={{ color: '#fff' }}>hyderabad</span>
            </div>
            <p>The Hyderabad chapter of the REC &amp; NIT Trichy alumni network. Trichy roots, Hyderabad home.</p>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#stories">Office Members</a></li>
              <li><a href="#posters">Posters</a></li>
            </ul>
          </div>
          <div>
            <h5>Get Involved</h5>
            <ul>
              <li><a href="#involve">Volunteer</a></li>
              <li><a href="#involve">Mentor</a></li>
              <li><a href="#involve">Contribute</a></li>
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
