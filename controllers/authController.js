const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Register page
exports.showRegister = (req, res) => {
  res.render('auth/register');
};

// Register logic
exports.register = async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({ username, password: hashedPassword });
  res.redirect('/auth/login');
};

// Login page
exports.showLogin = (req, res) => {
  res.render('auth/login');
};

// Logout
exports.logout = (req, res) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect('/');
  });
};
