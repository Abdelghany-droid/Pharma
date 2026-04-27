const { db } = require('../config/firebase');

const createPharmacy = async (data) => {
  const pharmacyRef = db.collection('pharmacies').doc();
  const payload = {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  await pharmacyRef.set(payload);
  return { id: pharmacyRef.id, ...payload };
};

const getPharmacyById = async (id) => {
  const doc = await db.collection('pharmacies').doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
};

const getAllPharmacies = async () => {
  const snapshot = await db.collection('pharmacies').get();
  const pharmacies = [];
  snapshot.forEach(doc => {
    pharmacies.push({ id: doc.id, ...doc.data() });
  });
  return pharmacies;
};

const updatePharmacy = async (id, data) => {
  const pharmacyRef = db.collection('pharmacies').doc(id);
  const updatePayload = { ...data, updatedAt: new Date() };
  await pharmacyRef.update(updatePayload);
  return { id, ...updatePayload };
};

const deletePharmacy = async (id) => {
  await db.collection('pharmacies').doc(id).delete();
  return true;
};

module.exports = {
  createPharmacy,
  getPharmacyById,
  getAllPharmacies,
  updatePharmacy,
  deletePharmacy
};
