import {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    getAllDepartments
} from '../models/studentModel.js';

// Add Student
const createStudent = async (req, res) => {
    try {
        const { name, email, department, semester } = req.body;

        if (!name || !email || !department || !semester) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        const result = await addStudent(req.body);

        res.status(201).json({
            success: true,
            message: 'Student added successfully',
            studentId: result.insertId
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Students
const getStudents = async (req, res) => {
    try {
        const students = await getAllStudents();

        res.status(200).json({
            success: true,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Departments
const getDepartments = async (req, res) => {
    try {
        const departments = await getAllDepartments();

        res.status(200).json({
            success: true,
            departments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Single Student
const getStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const student = await getStudentById(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Student
const editStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const existingStudent = await getStudentById(id);

        if (!existingStudent) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        await updateStudent(id, req.body);

        res.status(200).json({
            success: true,
            message: 'Student updated successfully'
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Student
const removeStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await deleteStudent(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export {
    createStudent,
    getStudents,
    getDepartments,
    getStudent,
    editStudent,
    removeStudent
};