const resumeController = require('../controller/resumeController');
const express = require('express');
const router = express.Router();

router.post('/', resumeController.createResume);
router.get('/:id', resumeController.getResume);
router.put('/:id', resumeController.updateResume);
router.delete('/:id', resumeController.deleteResume);

module.exports = router;