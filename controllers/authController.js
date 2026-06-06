const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const nodemailer = require('nodemailer');

// Email configuration for password reset
const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Register User
const register = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        // Validation
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'Passwords do not match' 
            });
        }

        if (password.length < 6) {
            return res.status(400).json({ 
                success: false, 
                message: 'Password must be at least 6 characters' 
            });
        }

        const connection = await pool.getConnection();

        // Check if user already exists
        const [existingUser] = await connection.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (existingUser.length > 0) {
            await connection.release();
            return res.status(409).json({ 
                success: false, 
                message: 'Email already registered' 
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        await connection.query(
            'INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, NOW())',
            [name, email, hashedPassword]
        );

        await connection.release();

        res.status(201).json({ 
            success: true, 
            message: 'User registered successfully. Please login.' 
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Registration failed' 
        });
    }
};

// Login User
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email and password are required' 
            });
        }

        const connection = await pool.getConnection();

        // Find user
        const [users] = await connection.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            await connection.release();
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid email or password' 
            });
        }

        const user = users[0];

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            await connection.release();
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid email or password' 
            });
        }

        // Update last login
        await connection.query(
            'UPDATE users SET last_login = NOW() WHERE id = ?',
            [user.id]
        );

        // Create JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
        );

        await connection.release();

        res.status(200).json({ 
            success: true, 
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Login failed' 
        });
    }
};

// Get user profile
const getProfile = async (req, res) => {
    try {
        const connection = await pool.getConnection();

        const [users] = await connection.query(
            'SELECT id, name, email, profile_picture, created_at, last_login FROM users WHERE id = ?',
            [req.userId]
        );

        await connection.release();

        if (users.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }

        res.status(200).json({ 
            success: true, 
            user: users[0]
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to retrieve profile' 
        });
    }
};

// Update user profile
const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;
        const connection = await pool.getConnection();

        // Check if email is already in use
        if (email) {
            const [existingUser] = await connection.query(
                'SELECT * FROM users WHERE email = ? AND id != ?',
                [email, req.userId]
            );

            if (existingUser.length > 0) {
                await connection.release();
                return res.status(409).json({ 
                    success: false, 
                    message: 'Email already in use' 
                });
            }
        }

        await connection.query(
            'UPDATE users SET name = ?, email = ? WHERE id = ?',
            [name || null, email || null, req.userId]
        );

        await connection.release();

        res.status(200).json({ 
            success: true, 
            message: 'Profile updated successfully' 
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to update profile' 
        });
    }
};

// Change password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body;

        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'New passwords do not match' 
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ 
                success: false, 
                message: 'Password must be at least 6 characters' 
            });
        }

        const connection = await pool.getConnection();

        const [users] = await connection.query(
            'SELECT password FROM users WHERE id = ?',
            [req.userId]
        );

        if (users.length === 0) {
            await connection.release();
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }

        const isPasswordValid = await bcrypt.compare(currentPassword, users[0].password);

        if (!isPasswordValid) {
            await connection.release();
            return res.status(401).json({ 
                success: false, 
                message: 'Current password is incorrect' 
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await connection.query(
            'UPDATE users SET password = ? WHERE id = ?',
            [hashedPassword, req.userId]
        );

        await connection.release();

        res.status(200).json({ 
            success: true, 
            message: 'Password changed successfully' 
        });
    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to change password' 
        });
    }
};

// Forgot password
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email is required' 
            });
        }

        const connection = await pool.getConnection();

        const [users] = await connection.query(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            await connection.release();
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }

        // Generate reset token
        const resetToken = jwt.sign(
            { id: users[0].id },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );

        // Store reset token in database
        await connection.query(
            'UPDATE users SET reset_token = ? WHERE id = ?',
            [resetToken, users[0].id]
        );

        // Send email (in production, implement actual email sending)
        const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

        console.log('Password reset link:', resetLink);

        await connection.release();

        res.status(200).json({ 
            success: true, 
            message: 'Password reset link sent to email',
            resetLink: resetLink // Remove in production
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to process forgot password' 
        });
    }
};

// Reset password
const resetPassword = async (req, res) => {
    try {
        const { token, newPassword, confirmPassword } = req.body;

        if (!token || !newPassword || !confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'Passwords do not match' 
            });
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const connection = await pool.getConnection();

            // Verify token matches database
            const [users] = await connection.query(
                'SELECT reset_token FROM users WHERE id = ?',
                [decoded.id]
            );

            if (users.length === 0 || users[0].reset_token !== token) {
                await connection.release();
                return res.status(401).json({ 
                    success: false, 
                    message: 'Invalid reset token' 
                });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);

            await connection.query(
                'UPDATE users SET password = ?, reset_token = NULL WHERE id = ?',
                [hashedPassword, decoded.id]
            );

            await connection.release();

            res.status(200).json({ 
                success: true, 
                message: 'Password reset successfully' 
            });
        } catch (err) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid or expired reset token' 
            });
        }
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to reset password' 
        });
    }
};

module.exports = {
    register,
    login,
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword
};
