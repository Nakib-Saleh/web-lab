let mongoose = require('mongoose');

let dailyNutritionLogSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    date: {
        type: Date
    },
    totalCaloriesPlanned: {
        type: Number
    },
    meals: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Meal'
    }],
    metCalorieTarget: {
        type: Boolean
    }
});

let DailyNutritionLog = mongoose.model('DailyNutritionLog', dailyNutritionLogSchema);
module.exports = DailyNutritionLog;