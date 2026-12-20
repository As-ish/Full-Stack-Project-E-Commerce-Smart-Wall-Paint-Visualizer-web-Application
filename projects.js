const express = require('express');
const router = express.Router();
const { getProjects, getProject, createProject, updateProject, deleteProject, toggleFavorite } = require('../controllers/projectController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(getProjects).post(createProject);
router.route('/:id').get(getProject).put(updateProject).delete(deleteProject);
router.put('/:id/favorite', toggleFavorite);

module.exports = router;
