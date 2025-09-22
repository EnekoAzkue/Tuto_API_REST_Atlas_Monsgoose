//  //  In src/services/workoutService.js

const Workout = require('../database/Workout');

const getAllWorkouts = async ( ) => {
    try
    {
        const allWorkouts = await Workout.getAllWorkouts( );
        return allWorkouts;
    }
    catch (error)
    {
        throw error;
    }
};

const getOneWorkout = async (workoutId) => {
    try
    {
        const workouts = await Workout.getOneWorkout(workoutId);
        return workouts;
    }
    catch (error)
    {
        throw error;
    }
};

const createNewWorkout = async (newWorkout) => {
    try
    {
        const createdWorkout =  Workout.createNewWorkout(newWorkout);
        return createdWorkout;
    }
    catch (error)
    {
        throw error;
    }
}

const updateOneWorkout = async(workoutId, changes) => {
    try
    {
        const updatedWorkout = await Workout.updateOneWorkout(workoutId, changes);
        return updatedWorkout;
    }
    catch (error)
    {
        throw error;
    }
};

const deleteOneWorkout = async(workoutId) => {
    try
    {
        const deletedWorkout = await Workout.deleteOneWorkout(workoutId);
        return deletedWorkout;
    }
    catch (error)
    {
        throw error;
    }
};

module.exports = { 
    getAllWorkouts,
    getOneWorkout,
    createNewWorkout,
    updateOneWorkout,
    deleteOneWorkout // *** ADD ***
}