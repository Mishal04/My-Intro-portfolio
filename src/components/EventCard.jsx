import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="event-card">
      <div className="event-header">
        <h3 className="event-title">{event.title}</h3>
        <div className="event-date">{formatDate(event.date)}</div>
      </div>
      
      <div className="event-content">
        <p className="event-description">{event.description}</p>
        {event.location && (
          <div className="event-location">
            <span className="location-icon">📍</span>
            {event.location}
          </div>
        )}
      </div>
      
      <div className="event-footer">
        <Link 
          to={`/register/${event.id}`} 
          className="register-button"
        >
          Register Now
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
