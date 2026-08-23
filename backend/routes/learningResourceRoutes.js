const express = require('express');
const router = express.Router();
const {
  getLearningResources,
  getLearningResourcesBySkill,
} = require('../controllers/learningResourceController');

router.get('/', getLearningResources);
router.get('/skill/:skillId', getLearningResourcesBySkill);

module.exports = router;
