const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const path = require('path');
const dotenv = require('dotenv');

// ✅ Load env FIRST
dotenv.config();

// Routes & passport config
const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');
require('./config/passport'); // ✅ after dotenv.config()

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// View engine
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Sessions & Passport
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'keyboard cat',
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/tasks', taskRoutes);
app.use('/auth', authRoutes);

// Quick fix: if anything still points to /dashboard, send to /tasks
app.get('/dashboard', (req, res) => res.redirect('/tasks'));

// Home
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Corporate Info Management App',
    user: req.user,
  });
});

// Connect to Mongo
const PORT = process.env.PORT || 3000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.log(err));
