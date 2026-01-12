const { Sequelize, DataTypes } = require('sequelize');
const db = require('../config/db');

const Job = db.define('jobs', {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  company: {
    type: DataTypes.STRING,
    allowNull: false
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false
  },
  salary: {
    type: DataTypes.STRING,
  },
  description: {
    type: DataTypes.TEXT,
  }
}, {
  freezeTableName: true
});

module.exports = Job;