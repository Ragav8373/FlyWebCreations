// const express = require('express');
// const router = express.Router();
// const { submitContactForm } = require('../controllers/contactController');

// router.post('/', submitContactForm);

// module.exports = router;


const express = require('express');
const router = express.Router();

const {
  submitContactForm,
  getContacts
} = require('../controllers/contactController');

const adminAuth = require('../middleware/adminAuth');

// Admin dashboard: view contact messages
router.get('/', adminAuth, getContacts);

// Public contact form submission
router.post('/', submitContactForm);

module.exports = router;