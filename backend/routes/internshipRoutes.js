const express = require('express');
const router = express.Router();
const { getInternships, getInternshipById } = require('../controllers/internshipController');

router.get('/', getInternships);
router.get('/:id', getInternshipById);

module.exports = router;
