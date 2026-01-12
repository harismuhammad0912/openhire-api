const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Ambil token dari header 'Authorization'
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Akses ditolak! Token tidak ada.' });
  }

  try {
    // Verifikasi token
    const verified = jwt.verify(token, 'RAHASIA_NEGARA');
    req.user = verified;
    next(); // Lanjut ke fungsi berikutnya
  } catch (error) {
    res.status(400).json({ message: 'Token tidak valid!' });
  }
};