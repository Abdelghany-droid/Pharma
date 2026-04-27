const { db, auth } = require('../config/firebase');

const createUser = async (userData) => {
  // Create user in Firebase Auth
  const userRecord = await auth.createUser({
    email: userData.email,
    password: userData.password,
    displayName: userData.name,
  });

  // Save additional data in Firestore
  const userRef = db.collection('users').doc(userRecord.uid);
  const userPayload = {
    email: userData.email,
    name: userData.name,
    role: userData.role,
    pharmacyId: userData.pharmacyId || null,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  await userRef.set(userPayload);
  
  return { id: userRecord.uid, ...userPayload };
};

const getUserById = async (id) => {
  const doc = await db.collection('users').doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
};

const getAllUsers = async (filter) => {
  let query = db.collection('users');
  
  if (filter.pharmacyId) {
    query = query.where('pharmacyId', '==', filter.pharmacyId);
  }

  const snapshot = await query.get();
  const users = [];
  snapshot.forEach(doc => {
    users.push({ id: doc.id, ...doc.data() });
  });
  return users;
};

const updateUser = async (id, data) => {
  const userRef = db.collection('users').doc(id);
  const updatePayload = { ...data, updatedAt: new Date() };
  delete updatePayload.password; // Do not update password here
  
  await userRef.update(updatePayload);
  return { id, ...updatePayload };
};

const deleteUser = async (id) => {
  await auth.deleteUser(id);
  await db.collection('users').doc(id).delete();
  return true;
};

module.exports = {
  createUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser
};
