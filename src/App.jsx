import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToHash from './components/ScrollToHash.jsx';
import Home from './pages/Home.jsx';
import AttendeePage from './pages/AttendeePage.jsx';
import PostersPage from './pages/PostersPage.jsx';

export default function App() {
  return (
    <div className="app">
      <ScrollToHash />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/attendee" element={<AttendeePage />} />
          <Route path="/posters" element={<PostersPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
