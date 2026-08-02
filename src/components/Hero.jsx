import React from 'react';
import { asset } from '../utils/asset.js';

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="wrap">
          <div className="hero-brand-wrap">
            <img src={asset('images/inittiate_logo.png')} alt="iNITTiate 2026 RECAL Hyderabad Seal Logo" className="hero-seal-logo" />
            <div>
              <span className="eyebrow">RECAL · Hyderabad Chapter</span>
              <h1>Trichy roots, <span className="serif-em">Hyderabad</span> home.</h1>
            </div>
          </div>

          <p className="lead">The Hyderabad chapter of the REC &amp; NIT Trichy alumni network — where every batch reconnects, mentors, hires, builds, and gives back. One city, five decades of alumni, one community.</p>
          
          <div className="cta-row">
            <a href="https://docs.google.com/forms/d/1KJfDBrYEYG8kIx08cXtCIjT6leWImEtrncqH2d901q4/preview" target="_blank" rel="noopener noreferrer" className="btn btn-red">Register for iNITTiate 2026 →</a>
          </div>

          {/* Signature Decades Band Motif */}
          <div className="decades">
            <div className="row">
              <div className="d">1970s<span>the pioneers</span></div>
              <div className="d">1980s<span>REC era</span></div>
              <div className="d">1990s<span>growth era</span></div>
              <div className="d">2000s<span>NIT era</span></div>
              <div className="d">2010s<span>tech boom</span></div>
              <div className="d">2020s<span>newest grads</span></div>
            </div>
            <div className="cap">Alumni from the batch of 1974 to the Class of 2026 — and counting.</div>
          </div>
        </div>
      </section>

      {/* HERITAGE STRIP */}
      <div className="heritage">
        <div className="wrap">
          <div className="chain">
            <span>Regional Engineering College, 1964</span>
            <span className="arrow">→</span>
            <span>NIT Tiruchirappalli</span>
            <span className="arrow">→</span>
            <span>RECAL Hyderabad</span>
          </div>
          <div className="links">
            <a href="https://www.nittrichyalumni.org" target="_blank" rel="noopener noreferrer">Alumni Association ↗</a>
            <a href="https://www.nitt.edu" target="_blank" rel="noopener noreferrer">NIT Trichy ↗</a>
          </div>
        </div>
      </div>

      {/* CHAPTER STATS */}
      <div className="wrap">
        <div className="stats">
          <div className="stat">
            <div className="n">50+</div>
            <div className="l">batches represented in Hyderabad</div>
          </div>
          <div className="stat">
            <div className="n">400+</div>
            <div className="l">alumni in the city network</div>
          </div>
        </div>
      </div>
    </>
  );
}
