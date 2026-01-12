import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Sign a JWT token with user data
 * @param {Object} payload - The data to encode in the token
 * @param {string} payload.id - User ID
 * @param {string} payload.role - User role
 * @param {string} payload.username - Username
 * @param {string} payload.email - User email
 * @param {string} expiresIn - Token expiration time (default: '1d')
 * @returns {string} Signed JWT token
 */
export const signToken = (payload, expiresIn = '1d') => {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined in environment variables');
    }
    
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};

/**
 * Verify and decode a JWT token
 * @param {string} token - The JWT token to verify
 * @returns {Object} Decoded token payload
 * @throws {Error} If token is invalid or expired
 */
export const verifyToken = (token) => {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined in environment variables');
    }
    
    return jwt.verify(token, process.env.JWT_SECRET);
};
