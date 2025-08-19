"use strict";

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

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

module.exports = exportFuns;
