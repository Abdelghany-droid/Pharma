const pharmacyService = require('../services/pharmacyService');
const Joi = require('joi');

const pharmacySchema = Joi.object({
  name: Joi.string().required(),
  isMainBranch: Joi.boolean().required(),
  mainBranchId: Joi.string().allow(null, ''),
  address: Joi.string().required(),
  contactInfo: Joi.string().required()
});

const createPharmacy = async (req, res, next) => {
  try {
    const { error } = pharmacySchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const pharmacy = await pharmacyService.createPharmacy(req.body);
    res.status(201).json(pharmacy);
  } catch (error) {
    next(error);
  }
};

const getPharmacyById = async (req, res, next) => {
  try {
    const pharmacy = await pharmacyService.getPharmacyById(req.params.id);
    if (!pharmacy) return res.status(404).json({ message: 'Pharmacy not found' });
    res.status(200).json(pharmacy);
  } catch (error) {
    next(error);
  }
};

const getAllPharmacies = async (req, res, next) => {
  try {
    const pharmacies = await pharmacyService.getAllPharmacies();
    res.status(200).json(pharmacies);
  } catch (error) {
    next(error);
  }
};

const updatePharmacy = async (req, res, next) => {
  try {
    const updatedPharmacy = await pharmacyService.updatePharmacy(req.params.id, req.body);
    res.status(200).json(updatedPharmacy);
  } catch (error) {
    next(error);
  }
};

const deletePharmacy = async (req, res, next) => {
  try {
    await pharmacyService.deletePharmacy(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPharmacy,
  getPharmacyById,
  getAllPharmacies,
  updatePharmacy,
  deletePharmacy
};
