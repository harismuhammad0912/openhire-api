const { Sequelize } = require('sequelize');
require('dotenv').config();

const db = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASSWORD, 
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false // Biar terminal tidak terlalu ramai
  }
);

// Fungsi untuk sinkronisasi tabel agar kolom role & apiKey muncul di Workbench
// NOTE: Disabled automatic alter sync to avoid ALTER statements on existing tables that may fail
const syncDb = async () => {
  try {
    await db.sync({ alter: true }); // 'alter: true' will add missing columns without deleting existing data
    console.log("Database & Tables Synchronized!");
  } catch (error) {
    console.error("Error syncing database:", error);
  }
};

// syncDb(); // Call this manually if you intentionally want to alter table schemas (risky on production)


module.exports = db;