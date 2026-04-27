const admin = require('firebase-admin');
const dotenv = require('dotenv');

dotenv.config();

// Since we are mocking production, if credentials are not found, we initialize without them or use application default credentials.
try {
  admin.initializeApp({
    credential: admin.credential.applicationDefault()
  });
  console.log('Firebase Admin initialized successfully');
} catch (error) {
  console.error('Firebase Admin initialization error', error.stack);
}

const db = admin.firestore();
const auth = admin.auth();

module.exports = { db, auth, admin };
