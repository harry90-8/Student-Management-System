import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/db.js';

import studentRouter from './routes/studentRoute.js';
import adminRouter from './routes/adminRoute.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Student Routes
app.use('/api/students', studentRouter);

// Admin Routes
app.use('/api/admin', adminRouter);

app.get('/', (req, res) => {
    res.send('Student Management API is running');
});

const PORT = 3000;

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);

    try {
        const connection = await db.getConnection();

        console.log('MySQL Connected Successfully');

        connection.release();
    } catch (error) {
        console.log('Database Connection Failed:', error.message);
    }
});