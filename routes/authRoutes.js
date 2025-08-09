const express = require('express');
const passport = require('passport');
const router = express.Router();

// Local login
router.get('/login', (req, res) => {
  res.render('auth/login', { title: 'Login' });
});

router.post('/login', passport.authenticate('local', {
  successRedirect: '/tasks',
  failureRedirect: '/auth/login'
}));

// Register (optional if you want to allow local user creation manually)
router.get('/register', (req, res) => {
  res.render('auth/register', { title: 'Register' });
});

// GitHub OAuth - Step 1: Redirect user to GitHub
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

// GitHub OAuth - Step 2: GitHub redirects user back here after login
router.get('/github/callback', passport.authenticate('github', {
  failureRedirect: '/auth/login',
  successRedirect: '/dashboard'
}));

// Logout
router.get('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect('/');
  });
});

module.exports = router;
