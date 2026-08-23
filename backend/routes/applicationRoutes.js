const express = require('express');
const router = express.Router();
const {
  createApplication,
  getApplicationsForStudent,
  getApplicationById,
  updateApplicationStatus,
} = require('../controllers/applicationController');

router.post('/', createApplication);
router.get('/student/:studentId', getApplicationsForStudent);
router.get('/:id', getApplicationById);
router.put('/:id/status', updateApplicationStatus);

module.exports = router;
