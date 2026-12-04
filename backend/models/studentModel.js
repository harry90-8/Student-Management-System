import db from '../config/db.js';

// Add Student

// Add Student
const addStudent = async (studentData) => {
    const {
        name,
        email,
        phone,
        department,
        semester,
        gender,
        enrollment_date
    } = studentData;

    const [result] = await db.query(
        `INSERT INTO students
        (name, email, phone, department, semester, gender, enrollment_date)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            name,
            email,
            phone || null,
            department,
            Number(semester),
            gender || null,
            enrollment_date || null
        ]
    );

    return result;
};


// Get All Students
const getAllStudents = async () => {
    const [students] = await db.query(
        'SELECT * FROM students ORDER BY id DESC'
    );

    return students;
};

// Get Single Student
const getStudentById = async (id) => {
    const [students] = await db.query(
        'SELECT * FROM students WHERE id = ?',
        [id]
    );

    return students[0];
};

// Get All Departments
const getAllDepartments = async () => {
    const [departments] = await db.query(
        `SELECT
            department AS name,
            COUNT(*) AS students
        FROM students
        GROUP BY department
        ORDER BY department`
    );

    return departments;
};

// Update Student
const updateStudent = async (id, studentData) => {
    const { name, email, phone, department, semester, gender, enrollment_date } = studentData;

    const [result] = await db.query(
        `UPDATE students SET
        name = ?, email = ?, phone = ?, department = ?,
        semester = ?, gender = ?, enrollment_date = ?
        WHERE id = ?`,
        [name, email, phone, department, semester, gender, enrollment_date, id]
    );

    return result;
};

// Delete Student
const deleteStudent = async (id) => {
    const [result] = await db.query(
        'DELETE FROM students WHERE id = ?',
        [id]
    );

    return result;
};

export {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    getAllDepartments
};