const express = require('express');
const db = require('./config/db');
const cors = require('cors');
const crypto = require('crypto');
require('dotenv').config();

const User = require('./models/User');
const ApiKey = require('./models/ApiKey');
const Job = require('./models/Job');

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => res.send('Openhire API is running'));

// Relasi
User.hasMany(ApiKey, { foreignKey: 'userId' });
ApiKey.belongsTo(User, { foreignKey: 'userId' });

// Hubungkan User <-> Job (setiap lowongan diposting oleh User)
User.hasMany(Job, { foreignKey: 'userId' });
Job.belongsTo(User, { foreignKey: 'userId' });

// Mount auth routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// API Endpoints
app.get('/api/keys', async (req, res) => {
    const keys = await ApiKey.findAll({ where: { userId: req.query.userId } });
    res.json(keys);
});

app.post('/api/keys/generate', async (req, res) => {
    const { userId, name } = req.body;
    const keyValue = 'nx-' + crypto.randomBytes(4).toString('hex');
    const newKey = await ApiKey.create({ name, key: keyValue, userId });
    res.json(newKey);
});

app.delete('/api/keys/:id', async (req, res) => {
    await ApiKey.destroy({ where: { id: req.params.id } });
    res.json({ message: "Deleted" });
});

app.get('/api/jobs', async (req, res) => {
    const jobs = await Job.findAll();
    res.json(jobs);
});

// Start app: authenticate DB then sync (safe) and start server
const start = async () => {
    try {
        await db.authenticate();
        console.log('✅ Database connection OK');

        // Safe sync (no alter/force) so we don't run ALTERs automatically
        await db.sync({ force: false, alter: false });
        console.log('✅ Database Synced (no schema changes)');

        // Mount admin routes
        const adminRoutes = require('./routes/adminRoutes');
        app.use('/api/admin', adminRoutes);

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => console.log(`🚀 Server running on Port ${PORT}`));
    } catch (err) {
        console.error('❌ Server start failed:', err.message);
        process.exit(1);
    }
};

start();