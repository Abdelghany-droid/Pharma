const insuranceService = require('../services/insuranceService');

exports.verify = async (req, res, next) => {
  try {
    const { patientId, medicineId } = req.body;
    const result = await insuranceService.verifyCoverage(patientId, medicineId);
    res.status(200).json(result);
  } catch (err) { next(err); }
};

exports.submit = async (req, res, next) => {
  try {
    const result = await insuranceService.submitClaim(req.body);
    res.status(201).json(result);
  } catch (err) { next(err); }
};
