const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// 1. Ambil semua pelamar (Untuk tabel Admin)
exports.getApplicants = async (req, res) => {
    try {
        const data = await Application.findAll({
            include: [
                { model: User, attributes: ['username', 'email'] },
                { model: Job, attributes: ['title', 'company', 'salary'] }
            ]
        });
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: "Gagal mengambil data pelamar", error: err.message });
    }
};

// 1b. Ambil semua user beserta lowongan yang mereka posting (untuk dashboard admin)
exports.getUsersWithJobs = async (req, res) => {
    try {
        console.log('getUsersWithJobs called');
        const users = await User.findAll({ attributes: ['id', 'username', 'email', 'createdAt'] });
        const result = [];
        for (const u of users) {
            const jobs = await Job.findAll({ where: { userId: u.id }, attributes: ['id','title','company','location','salary','createdAt'] });
            result.push({ id: u.id, username: u.username, email: u.email, createdAt: u.createdAt, jobs });
        }
        res.json(result);
    } catch (err) {
        console.error('getUsersWithJobs failed:', err);
        res.status(500).json({ message: 'Gagal mengambil user dan job', error: err.message });
    }
};

// 2. Tambah Lowongan Baru (Admin Input)
exports.createJob = async (req, res) => {
    try {
        const { title, company, salary, location, type, userId } = req.body;
        const newJob = await Job.create({ title, company, salary, location, type, userId });
        res.status(201).json({ message: "Lowongan berhasil diposting!", data: newJob });
    } catch (err) {
        res.status(500).json({ message: "Gagal membuat lowongan", error: err.message });
    }
};

// 3. Hapus Lowongan
exports.deleteJob = async (req, res) => {
    try {
        await Job.destroy({ where: { id: req.params.id } });
        res.json({ message: "Lowongan berhasil dihapus" });
    } catch (err) {
        res.status(500).json({ message: "Gagal menghapus", error: err.message });
    }
};

// 2. Tambah Lowongan Baru (Admin Input)
exports.createJob = async (req, res) => {
    try {
        const { title, company, salary, location, type } = req.body;
        const newJob = await Job.create({ title, company, salary, location, type });
        res.status(201).json({ message: "Lowongan berhasil diposting!", data: newJob });
    } catch (err) {
        res.status(500).json({ message: "Gagal membuat lowongan", error: err.message });
    }
};

// 3. Hapus Lowongan
exports.deleteJob = async (req, res) => {
    try {
        await Job.destroy({ where: { id: req.params.id } });
        res.json({ message: "Lowongan berhasil dihapus" });
    } catch (err) {
        res.status(500).json({ message: "Gagal menghapus", error: err.message });
    }
};