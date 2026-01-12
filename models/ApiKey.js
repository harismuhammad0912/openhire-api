const { DataTypes } = require('sequelize');
const db = require('../config/db');

const ApiKey = db.define('ApiKey', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    key: { type: DataTypes.STRING, unique: true },
    userId: { type: DataTypes.INTEGER, allowNull: false }
});

module.exports = ApiKey;