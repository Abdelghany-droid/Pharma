const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

const { authenticate } = require('../middleware/authMiddleware');

router.use(authenticate);
router.post('/po', supplierController.createPO);
router.get('/', supplierController.getAll);

module.exports = router;
