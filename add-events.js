// Simple script to add events to Firestore
// Run this with: node add-events.js

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: "AIzaSyChstGxIBqJ6yarsEoasjvLgqx-bnhsSzo",
  authDomain: "portfolio-867ce.firebaseapp.com",
  projectId: "portfolio-867ce",
  storageBucket: "portfolio-867ce.firebasestorage.app",
  messagingSenderId: "91714185039",
  appId: "1:91714185039:web:5900a00205f2457ee3c73a"
};

const sampleEvents = [
  {
    title: "React Workshop",
    date: "2025-02-15",
    description: "Learn React fundamentals in this comprehensive 3-hour session. Perfect for beginners who want to understand the basics of React development.",
    location: "Saylani Tech Center, FSD"
  },
  {
    title: "JavaScript Fundamentals",
    date: "2025-02-20",
    description: "Master the core concepts of JavaScript including ES6+ features, async programming, and modern development practices.",
    location: "Tech Hub, Karachi"
  },
  {
    title: "Web Development Bootcamp",
    date: "2025-02-25",
    description: "A complete web development course covering HTML, CSS, JavaScript, and popular frameworks. Build real-world projects.",
    location: "Digital Academy, Lahore"
  },
  {
    title: "UI/UX Design Workshop",
    date: "2025-03-01",
    description: "Learn design principles, user research, prototyping, and creating beautiful user interfaces. Bring your creativity!",
    location: "Design Studio, Islamabad"
  },
  {
    title: "Python for Beginners",
    date: "2025-03-05",
    description: "Start your programming journey with Python. Learn syntax, data structures, and build your first applications.",
    location: "Code Academy, FSD"
  },
  {
    title: "Mobile App Development",
    date: "2025-03-10",
    description: "Create mobile applications using React Native. Learn to build cross-platform apps for iOS and Android.",
    location: "Mobile Tech Center, Karachi"
  },
  {
    title: "AI & Machine Learning Summit",
    date: "2025-03-15",
    description: "Explore the future of AI and ML with industry experts. Learn about neural networks, deep learning, and practical AI applications in business.",
    location: "AI Innovation Hub, Karachi"
  },
  {
    title: "Blockchain & Cryptocurrency Workshop",
    date: "2025-03-20",
    description: "Dive deep into blockchain technology, smart contracts, and cryptocurrency development. Hands-on experience with Ethereum and Solidity.",
    location: "Blockchain Center, Lahore"
  },
  {
    title: "Cloud Computing with AWS",
    date: "2025-03-25",
    description: "Master Amazon Web Services from basics to advanced. Learn EC2, S3, Lambda, and deploy scalable applications in the cloud.",
    location: "Cloud Academy, Islamabad"
  },
  {
    title: "DevOps & CI/CD Pipeline",
    date: "2025-03-30",
    description: "Learn modern DevOps practices, Docker, Kubernetes, and automated deployment pipelines. Transform your development workflow.",
    location: "DevOps Institute, FSD"
  },
  {
    title: "Data Science & Analytics Bootcamp",
    date: "2025-04-05",
    description: "Comprehensive data science course covering Python, pandas, NumPy, machine learning, and data visualization with real-world projects.",
    location: "Data Science Lab, Karachi"
  },
  {
    title: "Cybersecurity & Ethical Hacking",
    date: "2025-04-10",
    description: "Learn cybersecurity fundamentals, penetration testing, and ethical hacking techniques. Protect systems from cyber threats.",
    location: "Security Academy, Lahore"
  },
  {
    title: "Full-Stack Development with MERN",
    date: "2025-04-15",
    description: "Complete full-stack development using MongoDB, Express.js, React, and Node.js. Build production-ready web applications.",
    location: "Full-Stack Institute, Islamabad"
  },
  {
    title: "Game Development with Unity",
    date: "2025-04-20",
    description: "Create amazing games using Unity 3D. Learn C# scripting, game physics, animation, and publish your games to multiple platforms.",
    location: "Game Studio, FSD"
  },
  {
    title: "Digital Marketing & SEO Masterclass",
    date: "2025-04-25",
    description: "Master digital marketing strategies, SEO optimization, social media marketing, and Google Analytics. Boost your online presence.",
    location: "Digital Marketing Hub, Karachi"
  }
];

async function addEvents() {
  try {
    console.log('Initializing Firebase...');
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    
    console.log('Adding events to Firestore...');
    const eventsCollection = collection(db, 'events');
    
    for (const event of sampleEvents) {
      const docRef = await addDoc(eventsCollection, event);
      console.log(`✅ Added: ${event.title} (ID: ${docRef.id})`);
    }
    
    console.log('🎉 All 15 events added successfully!');
    console.log('Now go to http://localhost:3001/events to see them!');
    
  } catch (error) {
    console.error('❌ Error adding events:', error);
  }
}

addEvents();



