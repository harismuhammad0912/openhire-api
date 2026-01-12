const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const adminController = require('../controllers/adminController');

// Public/User: Lihat semua lowongan
router.get('/', async (req, res) => {
    const jobs = await Job.findAll();
    res.json(jobs);
});

// Admin Only: Tambah & Hapus
router.post('/', adminController.createJob);
router.delete('/:id', adminController.deleteJob);

module.exports = router;