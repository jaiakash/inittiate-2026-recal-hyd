import React, { useState } from 'react';
import Posters from '../components/Posters.jsx';
import PosterLightboxModal from '../components/PosterLightboxModal.jsx';

export default function PostersPage() {
  const [selectedPoster, setSelectedPoster] = useState(null);

  return (
    <>
      <Posters onSelectPoster={(poster) => setSelectedPoster(poster)} />

      {selectedPoster && (
        <PosterLightboxModal
          poster={selectedPoster}
          onClose={() => setSelectedPoster(null)}
        />
      )}
    </>
  );
}
