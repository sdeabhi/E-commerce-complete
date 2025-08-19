"use strict";

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Define constants directly in the code to replace `config` usage
const JWT_SECRET_KEY = "your_jwt_secret_key"; // Replace with your secret key
const LOGIN_SESSION_EXPIRY_TIME = 60; // In minutes

const exportFuns = {};

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

exportFuns.getBcryptEncryption = async (textStr) => {
    return bcrypt.hash(textStr, 10);
};

exportFuns.compareBcryptEncryption = async (textStr, encryptText) => {
    return bcrypt.compare(textStr, encryptText);
};

exportFuns.getJwtEncryption = async (dataObj = {}, expiresIn = LOGIN_SESSION_EXPIRY_TIME + 'm') => {
    return new Promise((resolve, reject) => {
        jwt.sign(dataObj, JWT_SECRET_KEY, { expiresIn }, (err, token) => {
            if (err) reject(err);
            else resolve(token);
        });
    });
};

exportFuns.getJwtDecryption = async (authToken) => {
    return new Promise((resolve, reject) => {
        jwt.verify(authToken, JWT_SECRET_KEY, (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded);
        });
    });
};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Middleware to validate the request
exportFuns.ValidateRequest = async (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        if (!authHeader) {
            return res.status(401).json({ message: "Authorization header missing" });
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Token missing" });
        }

        const decoded = await exportFuns.getJwtDecryption(token);
        req.user = decoded; // Attach decoded data to the request object
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token", error: err });
    }
};

// Middleware to check user roles
exportFuns.CheckRole = (requiredRole) => {
    return (req, res, next) => {
        try {
            if (!req.user || req.user.role !== requiredRole) {
                return res.status(403).json({ message: "Access denied: insufficient permissions" });
            }
            next();
        } catch (err) {
            return res.status(500).json({ message: "An error occurred while verifying role", error: err });
        }
    };
};

module.exports = exportFuns;
