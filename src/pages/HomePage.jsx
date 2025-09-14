import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <main className="home-main">
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Event Registration System</h1>
            <p className="hero-description">
              Discover amazing events and register to participate. 
              Join workshops, seminars, and networking events in your area.
            </p>
            <Link to="/events" className="cta-button">
              View Events
            </Link>
          </div>
          <div className="hero-image">
            <div className="event-illustration">
              <div className="calendar-icon">📅</div>
              <div className="people-icon">👥</div>
              <div className="location-icon">📍</div>
            </div>
          </div>
        </div>
        
        <div className="features-section">
          <h2>Why Choose Our Platform?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Easy Registration</h3>
              <p>Simple and quick registration process for all events</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Access and register for events from any device</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Reliable</h3>
              <p>Your data is safe with our secure registration system</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
