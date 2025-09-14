import React, { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { addAllEvents } from '../utils/addEvents';
import Header from '../components/Header';
import Spinner from '../components/Spinner';
import './AdminPage.css';

const AdminPage = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [activeTab, setActiveTab] = useState('events');
  const [loadingRegistrations, setLoadingRegistrations] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: '',
    date: '',
    description: '',
    location: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Fetch registrations from Firebase
  const fetchRegistrations = async () => {
    setLoadingRegistrations(true);
    try {
      const registrationsCollection = collection(db, 'registrations');
      const registrationsSnapshot = await getDocs(registrationsCollection);
      const registrationsData = registrationsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRegistrations(registrationsData);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      setMessage('Error fetching registrations');
    } finally {
      setLoadingRegistrations(false);
    }
  };

  // Fetch events from Firebase
  const fetchEvents = async () => {
    try {
      const eventsCollection = collection(db, 'events');
      const eventsSnapshot = await getDocs(eventsCollection);
      const eventsData = eventsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(eventsData);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  // Delete registration
  const handleDeleteRegistration = async (registrationId) => {
    if (window.confirm('Are you sure you want to delete this registration?')) {
      try {
        await deleteDoc(doc(db, 'registrations', registrationId));
        setMessage('Registration deleted successfully!');
      } catch (error) {
        console.error('Error deleting registration:', error);
        setMessage('Error deleting registration');
      }
    }
  };

  // Add sample events
  const handleAddSampleEvents = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const success = await addAllEvents();
      if (success) {
        setMessage('All 15 events added successfully! Click "Refresh Events" to see them.');
      } else {
        setMessage('Error adding events. Please check console for details.');
      }
    } catch (error) {
      setMessage('Error adding sample events. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Event form validation
  const validateEventForm = () => {
    const errors = {};

    if (!eventForm.title.trim()) {
      errors.title = 'Event title is required';
    }

    if (!eventForm.date) {
      errors.date = 'Event date is required';
    } else {
      const selectedDate = new Date(eventForm.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        errors.date = 'Event date cannot be in the past';
      }
    }

    if (!eventForm.description.trim()) {
      errors.description = 'Event description is required';
    } else if (eventForm.description.trim().length < 20) {
      errors.description = 'Description must be at least 20 characters';
    }

    if (!eventForm.location.trim()) {
      errors.location = 'Event location is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form input changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setEventForm(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Create new event
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    
    if (!validateEventForm()) {
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const eventData = {
        title: eventForm.title.trim(),
        date: eventForm.date,
        description: eventForm.description.trim(),
        location: eventForm.location.trim()
      };

      await addDoc(collection(db, 'events'), eventData);
      setMessage('Event created successfully! Click "Refresh Events List" to see your new event.');
      setEventForm({ title: '', date: '', description: '', location: '' });
      setShowEventForm(false);
    } catch (error) {
      console.error('Error creating event:', error);
      setMessage('Error creating event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount - only once
  useEffect(() => {
    fetchRegistrations();
    fetchEvents();
  }, []);

  return (
    <div className="admin-page">
      <Header />
      <div className="admin-container">
        <div className="admin-content">
          <h1>Admin Panel</h1>
          <p>Manage events and view user registrations</p>
          
          {/* Tabs */}
          <div className="admin-tabs">
            <button 
              className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
              onClick={() => setActiveTab('events')}
            >
              📅 Events ({events.length})
            </button>
            <button 
              className={`tab-button ${activeTab === 'create' ? 'active' : ''}`}
              onClick={() => setActiveTab('create')}
            >
              ➕ Create Event
            </button>
            <button 
              className={`tab-button ${activeTab === 'registrations' ? 'active' : ''}`}
              onClick={() => setActiveTab('registrations')}
            >
              👥 Registrations ({registrations.length})
            </button>
          </div>

          {/* Events Tab */}
          {activeTab === 'events' && (
            <div className="tab-content">
              <div className="admin-actions">
                <button 
                  onClick={handleAddSampleEvents}
                  disabled={loading}
                  className="add-events-button"
                >
                  {loading ? (
                    <>
                      <Spinner />
                      Adding Events...
                    </>
                  ) : (
                    'Add Sample Events'
                  )}
                </button>
                <button 
                  onClick={fetchEvents}
                  className="refresh-button"
                >
                  🔄 Refresh Events
                </button>
              </div>
              
              <div className="events-list">
                <h3>Current Events ({events.length})</h3>
                {events.length === 0 ? (
                  <p className="no-data">No events found. Click "Add Sample Events" to get started.</p>
                ) : (
                  <div className="events-grid">
                    {events.map(event => (
                      <div key={event.id} className="event-item">
                        <h4>{event.title}</h4>
                        <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                        <p><strong>Location:</strong> {event.location}</p>
                        <p><strong>Description:</strong> {event.description.substring(0, 100)}...</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Create Event Tab */}
          {activeTab === 'create' && (
            <div className="tab-content">
              <div className="admin-actions">
                <button 
                  onClick={fetchEvents}
                  className="refresh-button"
                >
                  🔄 Refresh Events List
                </button>
              </div>
              
              <div className="create-event-section">
                <h3>Create New Event</h3>
                <p>Fill out the form below to create a new event</p>
                
                <form onSubmit={handleCreateEvent} className="event-form">
                  <div className="form-group">
                    <label htmlFor="title">Event Title *</label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      value={eventForm.title}
                      onChange={handleFormChange}
                      className={formErrors.title ? 'error' : ''}
                      placeholder="Enter event title"
                      disabled={loading}
                    />
                    {formErrors.title && <span className="error-message">{formErrors.title}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="date">Event Date *</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={eventForm.date}
                      onChange={handleFormChange}
                      className={formErrors.date ? 'error' : ''}
                      disabled={loading}
                    />
                    {formErrors.date && <span className="error-message">{formErrors.date}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="location">Event Location *</label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={eventForm.location}
                      onChange={handleFormChange}
                      className={formErrors.location ? 'error' : ''}
                      placeholder="Enter event location"
                      disabled={loading}
                    />
                    {formErrors.location && <span className="error-message">{formErrors.location}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">Event Description *</label>
                    <textarea
                      id="description"
                      name="description"
                      value={eventForm.description}
                      onChange={handleFormChange}
                      className={formErrors.description ? 'error' : ''}
                      placeholder="Enter detailed event description (minimum 20 characters)"
                      rows="4"
                      disabled={loading}
                    />
                    {formErrors.description && <span className="error-message">{formErrors.description}</span>}
                  </div>

                  <div className="form-actions">
                    <button
                      type="button"
                      onClick={() => {
                        setEventForm({ title: '', date: '', description: '', location: '' });
                        setFormErrors({});
                      }}
                      className="clear-button"
                      disabled={loading}
                    >
                      Clear Form
                    </button>
                    <button
                      type="submit"
                      className="create-button"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Spinner />
                          Creating Event...
                        </>
                      ) : (
                        'Create Event'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Registrations Tab */}
          {activeTab === 'registrations' && (
            <div className="tab-content">
              <div className="admin-actions">
                <button 
                  onClick={fetchRegistrations}
                  disabled={loadingRegistrations}
                  className="refresh-button"
                >
                  {loadingRegistrations ? (
                    <>
                      <Spinner />
                      Loading...
                    </>
                  ) : (
                    '🔄 Refresh'
                  )}
                </button>
              </div>
              
              <div className="registrations-list">
                <h3>User Registrations ({registrations.length})</h3>
                {registrations.length === 0 ? (
                  <p className="no-data">No registrations found. Users will appear here when they register for events.</p>
                ) : (
                  <div className="registrations-table">
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Event</th>
                          <th>Registration Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {registrations.map(registration => (
                          <tr key={registration.id}>
                            <td>{registration.name}</td>
                            <td>{registration.email}</td>
                            <td>{registration.phone}</td>
                            <td>{registration.eventTitle}</td>
                            <td>
                              {registration.timestamp 
                                ? new Date(registration.timestamp.seconds * 1000).toLocaleDateString()
                                : 'N/A'
                              }
                            </td>
                            <td>
                              <button 
                                onClick={() => handleDeleteRegistration(registration.id)}
                                className="delete-button"
                              >
                                🗑️ Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
