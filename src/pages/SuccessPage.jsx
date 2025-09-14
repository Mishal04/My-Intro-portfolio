import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import './SuccessPage.css';

const SuccessPage = () => {
  return (
    <div className="success-page">
      <Header />
      <div className="success-container">
        <div className="success-content">
          <div className="success-icon">
            <div className="checkmark">✓</div>
          </div>
          
          <h1>Registration Successful!</h1>
          
          <p className="success-message">
            Thank you for registering! Your registration has been confirmed and you will receive 
            a confirmation email shortly with all the event details.
          </p>
          
          <div className="success-details">
            <h3>What's Next?</h3>
            <ul>
              <li>Check your email for confirmation details</li>
              <li>Save the event date in your calendar</li>
              <li>Arrive 15 minutes early on the event day</li>
              <li>Bring a valid ID for check-in</li>
            </ul>
          </div>
          
          <div className="success-actions">
            <Link to="/events" className="view-events-button">
              View More Events
            </Link>
            <Link to="/" className="home-button">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
