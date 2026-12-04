import express from 'express';

import {
    createStudent,
    getStudents,
    getDepartments,
    getStudent,
    editStudent,
    removeStudent
} from '../controllers/studentController.js';

import authAdmin from '../middleware/auth.js';

const router = express.Router();

// Protected Student Routes
router.post('/add', authAdmin, createStudent);

router.get('/all', authAdmin, getStudents);

router.get('/departments', authAdmin, getDepartments);

router.get('/:id', authAdmin, getStudent);

router.put('/:id', authAdmin, editStudent);

router.delete('/:id', authAdmin, removeStudent);

export default router;