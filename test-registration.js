// Test registration data in Firebase
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, getDocs } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: "AIzaSyChstGxIBqJ6yarsEoasjvLgqx-bnhsSzo",
  authDomain: "portfolio-867ce.firebaseapp.com",
  projectId: "portfolio-867ce",
  storageBucket: "portfolio-867ce.firebasestorage.app",
  messagingSenderId: "91714185039",
  appId: "1:91714185039:web:5900a00205f2457ee3c73a"
};

async function testRegistration() {
  try {
    console.log('🔥 Testing registration data...');
    
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    
    // Add test registration
    const testRegistration = {
      eventId: "test-event-123",
      eventTitle: "Test Event",
      name: "Test User",
      email: "test@example.com",
      phone: "0300-1234567",
      timestamp: new Date()
    };
    
    const docRef = await addDoc(collection(db, 'registrations'), testRegistration);
    console.log('✅ Test registration added with ID:', docRef.id);
    
    // Read all registrations
    const registrationsSnapshot = await getDocs(collection(db, 'registrations'));
    console.log('📝 Total registrations:', registrationsSnapshot.size);
    
    registrationsSnapshot.forEach(doc => {
      console.log('Registration:', doc.id, doc.data());
    });
    
    console.log('🎉 Registration test successful!');
    console.log('Check Firebase Console to see the data');
    
  } catch (error) {
    console.error('❌ Registration test failed:', error.message);
  }
}

testRegistration();


