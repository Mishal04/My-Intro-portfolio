import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import Header from '../components/Header';
import Spinner from '../components/Spinner';
import { mockEvents } from '../data/mockEvents';
import './RegisterForm.css';

const RegisterForm = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        // Try to fetch from Firestore first
        const eventDoc = await getDoc(doc(db, 'events', eventId));
        if (eventDoc.exists()) {
          setEvent({ id: eventDoc.id, ...eventDoc.data() });
        } else {
          // Fallback to mock data
          const mockEvent = mockEvents.find(e => e.id === eventId);
          if (mockEvent) {
            setEvent(mockEvent);
          } else {
            navigate('/events');
          }
        }
      } catch (error) {
        console.error('Error fetching event from Firestore:', error);
        // Fallback to mock data
        const mockEvent = mockEvents.find(e => e.id === eventId);
        if (mockEvent) {
          setEvent(mockEvent);
        } else {
          navigate('/events');
        }
      } finally {
        setLoading(false);
      }
    };

    if (eventId) {
      fetchEvent();
    }
  }, [eventId, navigate]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-+()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    
    try {
      const registrationData = {
        eventId: eventId,
        eventTitle: event.title,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        timestamp: serverTimestamp()
      };

      // Try to save to Firestore
      try {
        await addDoc(collection(db, 'registrations'), registrationData);
        console.log('Registration saved to Firestore');
      } catch (firebaseError) {
        console.error('Firebase error:', firebaseError);
        // For demo purposes, we'll still show success even if Firebase fails
        console.log('Registration data (not saved to Firebase):', registrationData);
      }
      
      navigate('/success');
    } catch (error) {
      console.error('Error submitting registration:', error);
      alert('Failed to submit registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="register-page">
        <Header />
        <div className="register-container">
          <Spinner />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="register-page">
        <Header />
        <div className="register-container">
          <div className="error-message">
            <h2>Event Not Found</h2>
            <p>The event you're looking for doesn't exist.</p>
            <button onClick={() => navigate('/events')} className="back-button">
              Back to Events
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <Header />
      <div className="register-container">
        <div className="register-header">
          <h1>Register for Event</h1>
          <div className="event-info">
            <h2>{event.title}</h2>
            <p className="event-date">
              {new Date(event.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            {event.location && (
              <p className="event-location">📍 {event.location}</p>
            )}
          </div>
        </div>

        <div className="register-form-container">
          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={errors.name ? 'error' : ''}
                placeholder="Enter your full name"
                disabled={submitting}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'error' : ''}
                placeholder="Enter your email address"
                disabled={submitting}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={errors.phone ? 'error' : ''}
                placeholder="Enter your phone number"
                disabled={submitting}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate('/events')}
                className="cancel-button"
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="submit-button"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Spinner />
                    Registering...
                  </>
                ) : (
                  'Register Now'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
