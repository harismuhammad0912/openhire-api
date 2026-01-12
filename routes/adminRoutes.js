const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Ambil list users beserta lowongan yang mereka posting
router.get('/users-with-jobs', adminController.getUsersWithJobs);

// Ambil data pelamar (existing)
router.get('/applicants', adminController.getApplicants);

module.exports = router;