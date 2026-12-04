import 'dotenv/config';
import bcrypt from 'bcrypt';
import db from './config/db.js';

const createAdmin = async () => {
    try {
        const name = process.env.ADMIN_NAME;
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!name || !email || !password) {
            console.log('Please provide Admin details in .env');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            `INSERT INTO admins (name, email, password)
            VALUES (?, ?, ?)`,
            [name, email, hashedPassword]
        );

        console.log('Admin account created successfully');

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await db.end();
    }
};

createAdmin();