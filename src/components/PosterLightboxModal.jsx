import React from 'react';
import { asset } from '../utils/asset.js';

export default function PosterLightboxModal({ poster, onClose }) {
  if (!poster) return null;

  return (
    <div className="poster-lightbox-modal active" onClick={onClose}>
      <div className="poster-lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="poster-lightbox-close" onClick={onClose}>✕</button>
        <div className="poster-lightbox-img-wrap">
          <img src={asset(poster.image)} alt={poster.title} />
        </div>
      </div>
    </div>
  );
}
