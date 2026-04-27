const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

const { authenticate } = require('../middleware/authMiddleware');

router.use(authenticate);
router.post('/deduct', inventoryController.deductStock);
router.get('/alerts', inventoryController.getAlerts);

module.exports = router;
