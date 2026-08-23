const express = require('express');
const router = express.Router();
const { getRecommendations, getMissingSkills } = require('../controllers/recommendationController');

router.get('/:studentId', getRecommendations);
router.get('/:studentId/missing-skills/:internshipId', getMissingSkills);

module.exports = router;
