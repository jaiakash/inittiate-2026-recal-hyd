import React from 'react';

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">What the chapter is for</span>
          <h2>A community that actually shows up.</h2>
          <p>Not a mailing list. A living circle of NIT Trichy alumni in Hyderabad who meet in person, open doors for each other, and welcome every new batch to the city.</p>
        </div>
        
        <div className="grid-4">
          <div className="card">
            <div className="ico">↺</div>
            <h3>Reconnect</h3>
            <p>Find your batchmates and seniors who live and work in Hyderabad.</p>
          </div>
          <div className="card">
            <div className="ico">✦</div>
            <h3>Meet &amp; mingle</h3>
            <p>Informal socials, dinners and batch meetups through the year.</p>
          </div>
          <div className="card">
            <div className="ico">↗</div>
            <h3>Mentor &amp; hire</h3>
            <p>Referrals, mentorship, co-founders and roles — within the network.</p>
          </div>
          <div className="card">
            <div className="ico">♥</div>
            <h3>Give back</h3>
            <p>Support students, the institute, and each other's ventures.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
