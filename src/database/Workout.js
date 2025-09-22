//  //  In src/database/Workout.js

const Workout = require('../models/workoutModel');

const getAllWorkouts = async ( ) => {
    try
    {
        const workouts = await Workout.find( );
        return workouts;
    }
    catch (error)
    {
        throw error;
    }
};

const getOneWorkout = async (workoutId) => {
    try
    {
        const workouts = await Workout.findById(workoutId);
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
        let workoutToInsert = new Workout(newWorkout);
        const createdWorkout = await workoutToInsert.save( );
        return createdWorkout;
    }
    catch (error)
    {
        throw error;
    }
};

const updateOneWorkout = async(workoutId, changes) => {
    try
    {
        let updateOneWorkout = await Workout.findByIdAndUpdate(workoutId,
{ $set: changes }, { new: true });
        return updateOneWorkout;
    }
    catch (error)
    {
        throw error;
    }
};

const deleteOneWorkout = async(workoutId) => {
    try
    {
        let deleteOneWorkout = await Workout.findByIdAndDelete(workoutId);
        return deleteOneWorkout;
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