import React from 'react';
import { asset } from '../utils/asset.js';

export default function Events() {
  return (
    <section id="events">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Upcoming Flagship Event</span>
          <h2>iNITTiate 2026</h2>
          <p>Our flagship alumni evening — an informal mixer to welcome the newest batches and gather every generation in one room. No agenda, just your people.</p>
        </div>

        <div className="event-container">
          <div className="event-poster">
            <div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                <img src={asset('images/inittiate_logo.png')} alt="iNITTiate 2026 Seal" className="event-seal-logo" />
                <div>
                  <span className="tag">Saturday · 8 August 2026 · 6 PM</span>
                  <h3 style={{ margin: '4px 0 0' }}>An evening with your people.</h3>
                </div>
              </div>
              <div className="meta">
                Ananda Roof Top Hall (Yoga Hall), <b>Jubilee Hills International Centre</b>, Hyderabad.<br />
                Cocktail tables · batch corners · dinner · live music.
              </div>
            </div>
            <div className="row">
              <a href="https://docs.google.com/forms/d/1KJfDBrYEYG8kIx08cXtCIjT6leWImEtrncqH2d901q4/preview" target="_blank" rel="noopener noreferrer" className="btn btn-red">Register now →</a>
            </div>
          </div>

          <div className="event-flow-card">
            <h4>How registration works</h4>
            <ol className="steps">
              <li>
                <b>Register</b>
                <small>Fill Google Form — batch, branch, guests.</small>
              </li>
              <li>
                <b>Contribute</b>
                <small>Pay online — ₹1,500 (2025–26 batches) / ₹2,500 (earlier).</small>
              </li>
              <li>
                <b>Get confirmation</b>
                <small>Email + a digital pass with venue &amp; logistics.</small>
              </li>
              <li>
                <b>Check in at door</b>
                <small>Find your batch corner and dive in.</small>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
