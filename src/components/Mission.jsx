import React from 'react';

export default function Mission() {
  return (
    <section id="mission">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Our mission &amp; roadmap</span>
          <h2>Why we exist — and where we're going.</h2>
        </div>

        <div className="mission">
          <div className="k">Our mission</div>
          <div className="q">To bring every generation of NIT Trichy alumni in Hyderabad together — to reconnect, open doors for one another, welcome each new batch, and give back to the institute and its students.</div>
        </div>

        <div className="grid-2">
          <div className="card" style={{ background: 'var(--paper)' }}>
            <span className="eyebrow" style={{ color: 'var(--navy)' }}>2025 · Milestones</span>
            <h3>Initial Gatherings</h3>
            <p><b>May 2025:</b> First informal meetup of 30 members.<br /><b>Nov 2025:</b> Formal MoU signing event at T-Hub with ~90 members.</p>
          </div>
          <div className="card" style={{ background: 'var(--paper)' }}>
            <span className="eyebrow" style={{ color: 'var(--red)' }}>Now · 2026</span>
            <h3>Get the community moving</h3>
            <p>Grow the Hyderabad member base across every batch, run iNITTiate 2026, and expand informal city meetups.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
