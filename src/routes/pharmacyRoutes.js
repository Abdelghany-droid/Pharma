const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const pharmacyController = require('../controllers/pharmacyController');

const router = express.Router();

router.use(authenticate);

router.get('/', authorize(['admin', 'manager', 'pharmacist']), pharmacyController.getAllPharmacies);
router.get('/:id', authorize(['admin', 'manager', 'pharmacist']), pharmacyController.getPharmacyById);

router.post('/', authorize(['admin']), pharmacyController.createPharmacy);
router.put('/:id', authorize(['admin', 'manager']), pharmacyController.updatePharmacy);
router.delete('/:id', authorize(['admin']), pharmacyController.deletePharmacy);

module.exports = router;
