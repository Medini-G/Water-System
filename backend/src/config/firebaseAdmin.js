const admin = require('firebase-admin');
require('dotenv').config();

// Initialize Firebase Admin with credentials from environment variables or a service account key
// For hackathon purposes, you can place a serviceAccountKey.json in the backend folder
// and reference it, or use environment variables.

try {
  // If you have a serviceAccountKey.json, uncomment this block and comment out the default initialization:
  /*
  const serviceAccount = require('./serviceAccountKey.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  */

  // Default initialization (works if you have GOOGLE_APPLICATION_CREDENTIALS set)
  // or if testing locally without strict auth rules temporarily:
  admin.initializeApp();
  console.log('Firebase Admin Initialized');
} catch (error) {
  console.error('Firebase Admin Initialization Error:', error);
}

const db = admin.firestore();
const auth = admin.auth();

module.exports = { admin, db, auth };
