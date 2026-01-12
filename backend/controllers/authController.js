import bcrypt from 'bcrypt';
import User from '../models/User.js';
import { signToken } from '../utils/jwt.js';

export const register = async (req, res) => {
    // Basic validation
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!req.body.username || typeof req.body.username !== 'string' || req.body.username.trim().length < 3 || req.body.username.length > 20) {
        console.error('Validation error:', req.body);
        return res.status(400).json({ message: 'Username must be 3-20 chars.' });
    }

    if (!req.body.email || !emailRegex.test(req.body.email)) {
        console.error('Validation error:', req.body);
        return res.status(400).json({ message: 'Please provide a valid email.' });
    }

    if (!req.body.password || typeof req.body.password !== 'string' || req.body.password.length < 6) {
        console.error('Validation error:', req.body);
        return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const { username, email, password, role } = req.body;

    try {
        console.log('Register request body:', req.body);

        const existingUserByEmail = await User.findOne({ email });
        if (existingUserByEmail) {
            console.error('Email already exists:', email);
            return res.status(400).json({ message: 'Email already exists' });
        }

        const existingUserByUsername = await User.findOne({ username });
        if (existingUserByUsername) {
            console.error('Username already exists:', username);
            return res.status(400).json({ message: 'Username already exists' });
        }
        
        // Check if this is the admin user from .env
        const adminEmail = process.env.MY_EMAIL;
        const adminPassword = process.env.MY_PASSWORD;
        let userRole = role || 'user';
        
        if (adminEmail && adminPassword && email === adminEmail && password === adminPassword) {
            userRole = 'admin';
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, email, password: hashedPassword, role: userRole });
        try {
            await user.save();
        } catch (saveErr) {
            console.error('Mongo save error:', saveErr, 'User:', user);
            return res.status(500).json({ message: 'DB error: ' + saveErr.message });
        }
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
        if (!email || !emailRegex.test(email)) {
            return res.status(400).json({ message: 'Please provide a valid email.' });
        }
        if (!password || typeof password !== 'string' || password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters.' });
        }

        // Check if this matches admin credentials from .env
        const adminEmail = process.env.MY_EMAIL?.trim();
        const adminPassword = process.env.MY_PASSWORD?.trim();
        
        // Debug logging (remove in production)
        if (!adminEmail || !adminPassword) {
            console.log('Warning: MY_EMAIL or MY_PASSWORD not set in .env');
        }
        
        const isAdminCredentials = adminEmail && adminPassword && 
            email.trim() === adminEmail && password.trim() === adminPassword;
        
        if (isAdminCredentials) {
            console.log('Admin login attempt detected - credentials match .env');
        } else if (adminEmail && email.trim() === adminEmail) {
            console.log('Admin email matches but password does not match .env');
        }

        let user = await User.findOne({ email });

        // If admin credentials match but user doesn't exist, create admin account
        if (isAdminCredentials && !user) {
            const adminUsername = email.split('@')[0] || 'admin';
            const hashedPassword = await bcrypt.hash(password, 10);
            user = new User({
                username: adminUsername,
                email: adminEmail,
                password: hashedPassword,
                role: 'admin'
            });
            await user.save();
            console.log('Admin account created automatically');
        }

        // If user doesn't exist and it's not admin credentials, return error
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Verify password
        let isMatch = false;
        if (isAdminCredentials) {
            // If admin credentials from .env match exactly, always allow login
            // This ensures admin can always login with .env credentials
            isMatch = true;
            // Ensure user role is admin
            if (user.role !== 'admin') {
                user.role = 'admin';
                await user.save();
            }
            console.log('Admin credentials matched from .env');
        } else {
            // For regular users, check hashed password
            isMatch = await bcrypt.compare(password, user.password);
        }

        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = signToken(
            { id: user._id, role: user.role, username: user.username, email: user.email }
        );
        res.json({ token, id: user._id, username: user.username, email: user.email, role: user.role });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};