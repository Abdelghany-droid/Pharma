const userService = require('../services/userService');
const Joi = require('joi');

const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().required(),
  role: Joi.string().valid('admin', 'pharmacist', 'manager', 'cashier').required(),
  pharmacyId: Joi.string().allow(null, '')
});

const createUser = async (req, res, next) => {
  try {
    const { error } = userSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Simple check so users can only view their own profile unless they are admin/manager
    if (req.userData.role !== 'admin' && req.userData.role !== 'manager' && req.user.uid !== req.params.id) {
       return res.status(403).json({ message: 'Forbidden' });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const filter = {};
    if (req.userData.role === 'manager') {
       // Managers can only see users in their pharmacy
       filter.pharmacyId = req.userData.pharmacyId;
    }
    const users = await userService.getAllUsers(filter);
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    if (req.userData.role !== 'admin' && req.userData.role !== 'manager' && req.user.uid !== req.params.id) {
       return res.status(403).json({ message: 'Forbidden' });
    }
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createUser,
  getUser,
  getAllUsers,
  updateUser,
  deleteUser
};
