const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(authenticate);

router.get('/pdf', authorize(['admin', 'accountant']), reportController.generatePdfReport);
router.get('/excel', authorize(['admin', 'accountant']), reportController.generateExcelReport);

module.exports = router;
