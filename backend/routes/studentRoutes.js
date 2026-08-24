const express = require('express');
const router = express.Router();
const {
  createStudent,
  getStudents,
  getStudent,
  updateStudent,
  getStudentSkills,
  addStudentSkill,
  removeStudentSkill,
  getStudentProjects,
  addStudentProject,
  updateStudentProject
} = require('../controllers/studentController');
router.post('/', createStudent);
router.get('/:id', getStudent);
router.put('/:id', updateStudent);
router.get('/', getStudents);
router.get('/:id/skills', getStudentSkills);
router.post('/:id/skills', addStudentSkill);
router.delete('/:id/skills/:skillId', removeStudentSkill);

router.get('/:id/projects', getStudentProjects);
router.post('/:id/projects', addStudentProject);
router.put('/:id/projects/:projectId', updateStudentProject);

module.exports = router;
