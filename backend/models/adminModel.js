import db from '../config/db.js';

// Get Admin Profile
const getAdmin = async () => {
    const [admins] = await db.query(
        'SELECT id, name, email FROM admins LIMIT 1'
    );

    return admins[0];
};

// Get Admin By Email
const getAdminByEmail = async (email) => {
    const [admins] = await db.query(
        'SELECT * FROM admins WHERE email = ?',
        [email]
    );

    return admins[0];
};

// Update Admin Profile
const updateAdmin = async (id, name, email) => {
    const [result] = await db.query(
        `UPDATE admins
        SET name = ?, email = ?
        WHERE id = ?`,
        [name, email, id]
    );

    return result;
};

// Update Admin Password
const updateAdminPassword = async (id, password) => {
    const [result] = await db.query(
        'UPDATE admins SET password = ? WHERE id = ?',
        [password, id]
    );

    return result;
};

export {
    getAdmin,
    getAdminByEmail,
    updateAdmin,
    updateAdminPassword
};