import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import Header from '../components/Header';
import EventCard from '../components/EventCard';
import Spinner from '../components/Spinner';
import { addTestEvent } from '../utils/testFirebase';
import { mockEvents } from '../data/mockEvents';
import './EventsList.css';

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [testing, setTesting] = useState(false);

  const handleAddTestEvent = async () => {
    setTesting(true);
    try {
      await addTestEvent();
      alert('Test event added successfully! Refresh the page to see it.');
      window.location.reload();
    } catch (error) {
      alert('Failed to add test event: ' + error.message);
    } finally {
      setTesting(false);
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching events from Firestore...');
        
        // Try to fetch from Firestore first
        const eventsCollection = collection(db, 'events');
        const eventsSnapshot = await getDocs(eventsCollection);
        
        console.log('Events snapshot:', eventsSnapshot);
        console.log('Number of events found:', eventsSnapshot.size);
        
        const eventsData = eventsSnapshot.docs.map(doc => {
          console.log('Event document:', doc.id, doc.data());
          return {
            id: doc.id,
            ...doc.data()
          };
        });
        
        console.log('Processed events data:', eventsData);
        
        if (eventsData.length > 0) {
          setEvents(eventsData);
        } else {
          console.log('No events found in Firestore, using mock data');
          setEvents(mockEvents);
        }
      } catch (err) {
        console.error('Error fetching events from Firestore:', err);
        console.log('Using mock data as fallback');
        setEvents(mockEvents);
        setError(`Firebase connection failed, showing demo events. ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="events-page">
        <Header />
        <div className="events-container">
          <Spinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="events-page">
        <Header />
        <div className="events-container">
          <div className="error-message">
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="retry-button"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="events-page">
      <Header />
      <div className="events-container">
        <div className="events-header">
          <h1>Upcoming Events</h1>
          <p>Discover and register for amazing events happening in your area</p>
        </div>

        {events.length === 0 ? (
          <div className="no-events">
            <div className="no-events-icon">📅</div>
            <h2>No Events Available</h2>
            <p>There are currently no events scheduled. Check back later for updates!</p>
            <div className="debug-actions">
              <button 
                onClick={handleAddTestEvent}
                disabled={testing}
                className="test-button"
              >
                {testing ? 'Adding Test Event...' : 'Add Test Event'}
              </button>
              <p className="debug-info">
                If you see this message, it means Firebase is connected but no events exist in the database.
                Click the button above to add a test event, or go to <a href="/admin">Admin Panel</a> to add sample events.
              </p>
            </div>
          </div>
        ) : (
          <div className="events-grid">
            {events.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsList;
