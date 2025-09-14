// Firestore setup script
// Run this after updating your Firebase configuration

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

// Replace with your Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const sampleEvents = [
  {
    title: "React Workshop",
    date: "2025-02-15",
    description: "Learn React fundamentals in this comprehensive 3-hour session.",
    location: "Saylani Tech Center, FSD"
  },
  {
    title: "JavaScript Fundamentals", 
    date: "2025-02-20",
    description: "Master the core concepts of JavaScript including ES6+ features.",
    location: "Tech Hub, Karachi"
  },
  {
    title: "AI & Machine Learning Summit",
    date: "2025-03-15", 
    description: "Explore the future of AI and ML with industry experts.",
    location: "AI Innovation Hub, Karachi"
  }
];

async function setupFirestore() {
  try {
    console.log('🔥 Setting up Firestore...');
    
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    
    console.log('✅ Firebase connected');
    
    // Add sample events
    console.log('📝 Adding sample events...');
    for (const event of sampleEvents) {
      const docRef = await addDoc(collection(db, 'events'), event);
      console.log(`✅ Added: ${event.title} (ID: ${docRef.id})`);
    }
    
    console.log('🎉 Firestore setup complete!');
    console.log('Now go to http://localhost:3001/events to see your events');
    
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    console.log('\n🔧 Make sure:');
    console.log('1. Firebase configuration is correct');
    console.log('2. Firestore is enabled in Firebase Console');
    console.log('3. Security rules allow read/write access');
  }
}

setupFirestore();


