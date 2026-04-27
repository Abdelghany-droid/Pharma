const { db } = require('../config/firebase');

const createMedicine = async (data) => {
  const medicineRef = db.collection('medicines').doc();
  const payload = {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  // Store expiryDate as Firestore Timestamp or ISO string
  if (payload.expiryDate) {
    payload.expiryDate = new Date(payload.expiryDate);
  }
  
  await medicineRef.set(payload);
  return { id: medicineRef.id, ...payload };
};

const getMedicineById = async (id) => {
  const doc = await db.collection('medicines').doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
};

const getAllMedicines = async (filter) => {
  let query = db.collection('medicines');
  
  if (filter.pharmacyId) {
    query = query.where('pharmacyId', '==', filter.pharmacyId);
  }

  const snapshot = await query.get();
  const medicines = [];
  snapshot.forEach(doc => {
    medicines.push({ id: doc.id, ...doc.data() });
  });
  return medicines;
};

const updateMedicine = async (id, data) => {
  const medicineRef = db.collection('medicines').doc(id);
  const updatePayload = { ...data, updatedAt: new Date() };
  
  if (updatePayload.expiryDate) {
    updatePayload.expiryDate = new Date(updatePayload.expiryDate);
  }

  await medicineRef.update(updatePayload);
  return { id, ...updatePayload };
};

const deleteMedicine = async (id) => {
  await db.collection('medicines').doc(id).delete();
  return true;
};

module.exports = {
  createMedicine,
  getMedicineById,
  getAllMedicines,
  updateMedicine,
  deleteMedicine
};
