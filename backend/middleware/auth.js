import jwt from 'jsonwebtoken';

const authAdmin = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Not Authorized. Login again.'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.adminId = decoded.id;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

export default authAdmin;