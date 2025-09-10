// ==================================================
// src/components/HeroSection.jsx
// ==================================================
import React, { useState } from 'react';
import { Play } from 'lucide-react';
import PhoneMockup from './PhoneMockup';

const HeroSection = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    console.log('Email submitted:', email);
    // Add your form submission logic here
  };

  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Capture, organize, and tackle your to-dos from anywhere.
          </h1>
          
          <p className="hero-subtitle">
            Escape the clutter and chaos—unleash your productivity with Trello.
          </p>

          <div className="hero-form">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="hero-input"
            />
            <button
              onClick={handleSubmit}
              className="hero-form-btn"
            >
              Sign up - it's free!
            </button>
          </div>

          <p className="hero-privacy">
            By entering my email, I acknowledge the{' '}
            <a href="#">Atlassian Privacy Policy</a>
          </p>

          <button className="hero-video-btn">
            <span>Watch video</span>
            <Play size={16} />
          </button>
        </div>

        {/* Right Content - Phone Mockup */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <PhoneMockup />
        </div>
      </div>

      {/* Decorative Elements */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '256px',
        height: '256px',
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        borderRadius: '50%',
        opacity: 0.1,
        transform: 'translate(-50%, 50%)'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '384px',
        height: '384px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '50%',
        opacity: 0.1,
        transform: 'translate(50%, 50%)'
      }}></div>
    </section>
  );
};

export default HeroSection;
