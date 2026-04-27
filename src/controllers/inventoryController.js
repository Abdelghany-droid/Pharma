const inventoryService = require('../services/inventoryService');

exports.deductStock = async (req, res, next) => {
  try {
    const { medicineId, quantity } = req.body;
    const result = await inventoryService.deductStock(medicineId, quantity);
    res.status(200).json(result);
  } catch (err) { next(err); }
};

exports.getAlerts = async (req, res, next) => {
  try {
    const alerts = await inventoryService.getLowStockAlerts();
    res.status(200).json(alerts);
  } catch (err) { next(err); }
};
