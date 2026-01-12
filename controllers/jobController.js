const Job = require('../models/Job');

// Fungsi untuk tambah lowongan kerja baru
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json({ message: 'Lowongan berhasil dibuat!', data: job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fungsi untuk ambil semua lowongan kerja
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.findAll();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ambil satu data berdasarkan ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) return res.status(404).json({ message: 'Data tidak ditemukan' });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update data pekerjaan
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) return res.status(404).json({ message: 'Data tidak ditemukan' });
    await job.update(req.body);
    res.json({ message: 'Data berhasil diupdate', data: job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Hapus data pekerjaan
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) return res.status(404).json({ message: 'Data tidak ditemukan' });
    await job.destroy();
    res.json({ message: 'Data berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};