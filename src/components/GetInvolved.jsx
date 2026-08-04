import React from 'react';
import { Link } from 'react-router-dom';

export default function GetInvolved() {
  return (
    <>
      <section id="involve">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Get Involved</span>
            <h2>Find your way in.</h2>
          </div>

          <div className="grid-3">
            <div className="icard">
              <h3>Join the Community</h3>
              <p>Get on the city list, connect with chapter office bearers, and never miss a meetup or batch gathering in Hyderabad.</p>
              <a href="mailto:recal.hyderabad.nitt@gmail.com?subject=Join%20RECAL%20Hyderabad%20Network" className="read-more">Connect with Chapter →</a>
            </div>
            <div className="icard">
              <h3>Mentor &amp; Share Roles</h3>
              <p>Guide juniors arriving in Cyberabad, post open engineering roles, share referrals, or back a founder.</p>
              <a href="mailto:recal.hyderabad.nitt@gmail.com?subject=Mentorship%20%26%20Opportunities" className="read-more">Connect &amp; Share →</a>
            </div>
            <div className="icard">
              <h3>Volunteer &amp; Host</h3>
              <p>Rally your batchmates, help organize flagship chapter mixers, or sponsor alumni events in the city.</p>
              <a href="mailto:recal.hyderabad.nitt@gmail.com?subject=Volunteer%20%26%20Hosting" className="read-more">Get Involved →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="connected" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Part of something bigger</span>
            <h2>Connected to the wider NIT Trichy network.</h2>
            <p>RECAL Hyderabad is a regional chapter of the global REC / NIT Trichy alumni family. Explore the parent bodies:</p>
          </div>

          <div className="link-cards">
            <a className="lcard" href="https://www.nittrichyalumni.org" target="_blank" rel="noopener noreferrer">
              <div>
                <div className="t">NIT Trichy Alumni Association</div>
                <div className="s">The global alumni body · nittrichyalumni.org</div>
              </div>
              <div className="go">↗</div>
            </a>
            <a className="lcard" href="https://www.nitt.edu" target="_blank" rel="noopener noreferrer">
              <div>
                <div className="t">NIT Tiruchirappalli</div>
                <div className="s">The institute · nitt.edu</div>
              </div>
              <div className="go">↗</div>
            </a>
          </div>

          <div className="social-row">
            <span>Find the chapter:</span>
            <a href="mailto:recal.hyderabad.nitt@gmail.com">recal.hyderabad.nitt@gmail.com</a>
          </div>

          <div className="contact-bearers-note">
            <span>Want to reach a person rather than the shared inbox?</span>
            <Link to="/#office-bearers">Meet the office bearers →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
