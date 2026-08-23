const express = require('express');
const router = express.Router();
const { submitFeedback, getFeedbackForApplication } = require('../controllers/feedbackController');

router.post('/', submitFeedback);
router.get('/application/:applicationId', getFeedbackForApplication);

module.exports = router;
