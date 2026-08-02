import React from 'react';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Mission from '../components/Mission.jsx';
import Events from '../components/Events.jsx';
import AttendeesTeaser from '../components/AttendeesTeaser.jsx';
import OfficeMembers from '../components/OfficeMembers.jsx';
import PostersTeaser from '../components/PostersTeaser.jsx';
import GetInvolved from '../components/GetInvolved.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Mission />
      <Events />
      <AttendeesTeaser />
      <OfficeMembers />
      <PostersTeaser />
      <GetInvolved />
    </>
  );
}
