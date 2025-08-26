const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Express App' });
});

router.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

router.get('/register', (req, res) => {
  res.render('register', { title: 'Express App' });
});

router.get('/login', (req, res) => {
  res.render('login', { title: 'Express App' });
});

router.get('/dashboard', (req, res) => {
  res.render('dashboard', { title: 'Express App' });
});

module.exports = router;