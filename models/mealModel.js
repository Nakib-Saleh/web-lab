let mongoose = require('mongoose');

let mealSchema = new mongoose.Schema({
    name: {
        type: String
    },
    ingredients: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'GroceryItem'
    }],
    mealType: {
        type: String,
        enum: ['breakfast', 'lunch', 'dinner', 'snack']
    },
    plannedDate: {
        type: Date
    },
    totalCalories: {
        type: Number
    },
    cooked: {
        type: Boolean,
        default: false
    }
});

let Meal = mongoose.model('Meal', mealSchema);
module.exports = Meal;