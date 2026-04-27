const supplierService = require('../services/supplierService');

exports.createPO = async (req, res, next) => {
  try {
    const po = await supplierService.createPurchaseOrder(req.body.supplierId, req.body);
    res.status(201).json(po);
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await supplierService.getSuppliers();
    res.status(200).json(list);
  } catch (err) { next(err); }
};
