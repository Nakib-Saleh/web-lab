let mongoose = require('mongoose');

let nutritionInfoSchema = new mongoose.Schema({
    foodName: {
        type: String,
        required: true
    },
    caloriesPerUnit: {
        type: Number,
        required: true
    },
    protein: {
        type: Number
    },
    carbs: {
        type: Number
    },
    fat: {
        type: Number
    },
    restrictedFor: {
        type: [String]
    }
});

let NutritionInfo = mongoose.model('NutritionInfo', nutritionInfoSchema);
module.exports = NutritionInfo;