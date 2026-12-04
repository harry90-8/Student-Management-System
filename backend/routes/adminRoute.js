import express from 'express';

import {
    loginAdmin,
    getAdminProfile,
    editAdminProfile,
    changeAdminPassword
} from '../controllers/adminController.js';

import authAdmin from '../middleware/auth.js';

const router = express.Router();

// Admin Login (Public)
router.post('/login', loginAdmin);

// Protected Admin Routes
router.get('/profile', authAdmin, getAdminProfile);
router.put('/profile', authAdmin, editAdminProfile);
router.put('/change-password', authAdmin, changeAdminPassword);

export default router;