// Test Firebase connection
// Run this with: node test-firebase.js

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, getDocs } = require('firebase/firestore');

// Replace with your Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

async function testFirebase() {
  try {
    console.log('🔥 Testing Firebase connection...');
    
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    
    console.log('✅ Firebase initialized successfully');
    
    // Test adding a document
    const testData = {
      title: 'Test Event',
      date: '2025-01-01',
      description: 'This is a test event',
      location: 'Test Location',
      timestamp: new Date()
    };
    
    const docRef = await addDoc(collection(db, 'events'), testData);
    console.log('✅ Test document added with ID:', docRef.id);
    
    // Test reading documents
    const eventsSnapshot = await getDocs(collection(db, 'events'));
    console.log('✅ Successfully read', eventsSnapshot.size, 'documents from Firestore');
    
    console.log('🎉 Firebase connection test successful!');
    console.log('Your Firebase is properly configured and working.');
    
  } catch (error) {
    console.error('❌ Firebase connection test failed:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Make sure you copied the correct Firebase configuration');
    console.log('2. Ensure Firestore is enabled in your Firebase project');
    console.log('3. Check that your security rules allow read/write access');
    console.log('4. Verify your project ID and API key are correct');
  }
}

testFirebase();


