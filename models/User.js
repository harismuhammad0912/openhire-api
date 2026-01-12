const { DataTypes } = require('sequelize');
const db = require('../config/db');

const User = db.define('User', {
  username: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'user'), defaultValue: 'user' },
  apiKey: { type: DataTypes.STRING, unique: true, allowNull: true } // Kolom API Key
});

module.exports = User;