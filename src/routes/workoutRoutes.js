// In src/routes/workoutRoutes.js
const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workoutController');

// *** ADD ***
const middleware = require('../middleware/verifyData');


router.get('/', workoutController.getAllWorkouts);
router.get('/:workoutId', workoutController.getOneWorkout);

// *** MODIFY ***
router.post('/', middleware.verify, workoutController.createNewWorkout);


router.patch('/:workoutId', workoutController.updateOneWorkout);
router.delete('/:workoutId', workoutController.deleteOneWorkout);

module.exports = router;