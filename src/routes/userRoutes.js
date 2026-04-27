const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const userController = require('../controllers/userController');

const router = express.Router();

// Public route (if self-registration is allowed) or protected mostly
// router.post('/', userController.createUser);

router.use(authenticate);

// Protected routes
router.get('/:id', userController.getUser);
router.put('/:id', authorize(['admin', 'manager', 'pharmacist']), userController.updateUser);

// Admin / Manager only routes
router.post('/', authorize(['admin', 'manager']), userController.createUser);
router.get('/', authorize(['admin', 'manager']), userController.getAllUsers);
router.delete('/:id', authorize(['admin']), userController.deleteUser);

module.exports = router;
