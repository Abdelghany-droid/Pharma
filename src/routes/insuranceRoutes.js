const express = require('express');
const router = express.Router();
const insuranceController = require('../controllers/insuranceController');
const { authenticate } = require('../middleware/authMiddleware');

router.use(authenticate);
router.post('/verify', insuranceController.verify);
router.post('/claim', insuranceController.submit);

module.exports = router;
