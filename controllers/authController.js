const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

exports.register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    console.log('Register attempt for', email);
    const hashedPassword = await bcrypt.hash(password, 10);
    const generatedKey = crypto.randomBytes(16).toString('hex');

    const newUser = await User.create({
      username, email, password: hashedPassword,
      role: role || 'user',
      apiKey: generatedKey
    });
    res.status(201).json({ message: 'User berhasil dibuat!', data: newUser });
  } catch (error) {
    console.error('Register failed:', error.message);
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt for', email);
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      console.warn('Login failed for', email);
      return res.status(400).json({ message: 'Email atau Password salah!' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, 'RAHASIA_NEGARA', { expiresIn: '1d' });
    res.json({
      token,
      role: user.role,
      username: user.username,
      apiKey: user.apiKey
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// FITUR BARU: Generate Key dari Dashboard
exports.generateNewKey = async (req, res) => {
  try {
    const newKey = crypto.randomBytes(16).toString('hex');
    await User.update({ apiKey: newKey }, { where: { id: req.user.id } });
    res.json({ apiKey: newKey });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// Fungsi untuk Admin melihat semua user yang terdaftar
exports.getAllUsers = async (req, res) => {
  try {
    // Hanya ambil username, email, dan role (password jangan dikirim)
    const users = await User.findAll({ attributes: ['id', 'username', 'email', 'role'] });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};