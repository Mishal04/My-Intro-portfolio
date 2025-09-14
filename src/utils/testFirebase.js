import { db } from '../firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';

export const testFirebaseConnection = async () => {
  try {
    console.log('Testing Firebase connection...');
    
    // Test reading from events collection
    const eventsCollection = collection(db, 'events');
    const eventsSnapshot = await getDocs(eventsCollection);
    console.log('Events collection exists:', eventsSnapshot.size, 'documents');
    
    // Test adding a test document
    const testData = {
      title: 'Test Event',
      date: '2025-01-01',
      description: 'This is a test event',
      location: 'Test Location',
      timestamp: new Date()
    };
    
    const docRef = await addDoc(collection(db, 'test'), testData);
    console.log('Test document added with ID:', docRef.id);
    
    return true;
  } catch (error) {
    console.error('Firebase connection test failed:', error);
    return false;
  }
};

export const addTestEvent = async () => {
  try {
    const testEvent = {
      title: 'Test Event - React Workshop',
      date: '2025-02-15',
      description: 'This is a test event to verify Firebase connection',
      location: 'Test Location, FSD'
    };
    
    const docRef = await addDoc(collection(db, 'events'), testEvent);
    console.log('Test event added with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error adding test event:', error);
    throw error;
  }
};



