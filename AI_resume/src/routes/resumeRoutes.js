const router = require('express').Router();
const { generate, list } = require('../controllers/resumeController');

router.post('/generate', generate);
router.get('/user/:user_id', list);

module.exports = router;
