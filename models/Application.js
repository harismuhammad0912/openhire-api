const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Application = db.define('Application', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    status: { type: DataTypes.STRING, defaultValue: 'Pending' }
});

module.exports = Application;