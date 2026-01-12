// controllers/apiController.js
const crypto = require('crypto');
const ApiKey = require('../models/ApiKey');

exports.generateKey = async (req, res) => {
    const { keyName, userId } = req.body;
    const keyValue = 'oh-' + crypto.randomBytes(4).toString('hex');
    const newKey = await ApiKey.create({ keyName, keyValue, userId });
    res.json(newKey);
};