const medicineService = require('../services/medicineService');
const Joi = require('joi');

const medicineSchema = Joi.object({
  name: Joi.string().required(),
  genericName: Joi.string().required(),
  manufacturer: Joi.string().required(),
  barcode: Joi.string().required(),
  price: Joi.number().min(0).required(),
  category: Joi.string().required(),
  pharmacyId: Joi.string().required(),
  quantity: Joi.number().integer().min(0).required(),
  expiryDate: Joi.date().iso().required()
});

const createMedicine = async (req, res, next) => {
  try {
    const { error } = medicineSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const medicine = await medicineService.createMedicine(req.body);
    res.status(201).json(medicine);
  } catch (error) {
    next(error);
  }
};

const getMedicineById = async (req, res, next) => {
  try {
    const medicine = await medicineService.getMedicineById(req.params.id);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
    res.status(200).json(medicine);
  } catch (error) {
    next(error);
  }
};

const getAllMedicines = async (req, res, next) => {
  try {
    const filter = {};
    if (req.userData.role !== 'admin') {
       // Non-admins can only see medicines in their pharmacy branch
       filter.pharmacyId = req.userData.pharmacyId;
    }
    const medicines = await medicineService.getAllMedicines(filter);
    res.status(200).json(medicines);
  } catch (error) {
    next(error);
  }
};

const updateMedicine = async (req, res, next) => {
  try {
    const updatedMedicine = await medicineService.updateMedicine(req.params.id, req.body);
    res.status(200).json(updatedMedicine);
  } catch (error) {
    next(error);
  }
};

const deleteMedicine = async (req, res, next) => {
  try {
    await medicineService.deleteMedicine(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMedicine,
  getMedicineById,
  getAllMedicines,
  updateMedicine,
  deleteMedicine
};
