import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Mission from './components/Mission.jsx';
import Events from './components/Events.jsx';
import Attendees from './components/Attendees.jsx';
import OfficeMembers from './components/OfficeMembers.jsx';
import Posters from './components/Posters.jsx';
import GetInvolved from './components/GetInvolved.jsx';
import Footer from './components/Footer.jsx';
import AttendeeModal from './components/AttendeeModal.jsx';
import PosterLightboxModal from './components/PosterLightboxModal.jsx';

export default function App() {
  const [selectedAttendee, setSelectedAttendee] = useState(null);
  const [selectedPoster, setSelectedPoster] = useState(null);

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Mission />
        <Events />
        <Attendees onSelectAttendee={(item) => setSelectedAttendee(item)} />
        <OfficeMembers />
        <Posters onSelectPoster={(poster) => setSelectedPoster(poster)} />
        <GetInvolved />
      </main>
      <Footer />

      {selectedAttendee && (
        <AttendeeModal 
          attendee={selectedAttendee} 
          onClose={() => setSelectedAttendee(null)} 
        />
      )}

      {selectedPoster && (
        <PosterLightboxModal 
          poster={selectedPoster} 
          onClose={() => setSelectedPoster(null)} 
        />
      )}
    </div>
  );
}
