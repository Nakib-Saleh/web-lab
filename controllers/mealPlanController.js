let User = require('../models/userModel');
let GroceryItem = require('../models/groceryItemModel');
let NutritionInfo = require('../models/nutritionInfoModel');
let Meal = require('../models/mealModel');
let DailyNutritionLog = require('../models/dailyNutritionLogModel');

let calculateDailyCalories = function (user) {
    let bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) - 161;
    let dailyCalories = bmr * 1.55;
    return Math.round(dailyCalories);
};

let getCalorieDistribution = function (dailyCalories) {
    return {
        breakfast: Math.round(dailyCalories * 0.25),
        lunch: Math.round(dailyCalories * 0.35),
        dinner: Math.round(dailyCalories * 0.30),
        snack: Math.round(dailyCalories * 0.10)
    };
};

let generateMealPlan = async function (req, res) {
    try {
        let userId = req.params.userId;

        let user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        let dailyCalories = calculateDailyCalories(user);
        let distribution = getCalorieDistribution(dailyCalories);

        let today = new Date();

        let groceries = await GroceryItem.find({
            status: 'available',
            expiryDate: { $gte: today }
        }).sort({ expiryDate: 1 }); 

        let nutritionData = await NutritionInfo.find();

        let nutritionMap = {};
        for (let i = 0; i < nutritionData.length; i++) {
            nutritionMap[nutritionData[i].foodName.toLowerCase()] = nutritionData[i];
        }

        let eligibleGroceries = [];
        for (let j = 0; j < groceries.length; j++) {
            let grocery = groceries[j];
            let nutrition = nutritionMap[grocery.name.toLowerCase()];

            if (!nutrition) {
                continue;
            }

            let isRestricted = false;
            if (nutrition.restrictedFor && user.dietaryRestrictions) {
                for (let k = 0; k < user.dietaryRestrictions.length; k++) {
                    if (nutrition.restrictedFor.indexOf(user.dietaryRestrictions[k]) !== -1) {
                        isRestricted = true;
                        break;
                    }
                }
            }

            if (!isRestricted) {
                eligibleGroceries.push({
                    grocery: grocery,
                    nutrition: nutrition
                });
            }
        }

        eligibleGroceries.sort(function (a, b) {
            return b.nutrition.caloriesPerUnit - a.nutrition.caloriesPerUnit;
        });

        let mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
        let createdMeals = [];
        let usedGroceryIds = [];

        for (let m = 0; m < mealTypes.length; m++) {
            let mealType = mealTypes[m];
            let targetCalories = distribution[mealType];
            let tolerance = targetCalories * 0.1; 

            let mealIngredients = [];
            let totalMealCalories = 0;

            for (let n = 0; n < eligibleGroceries.length; n++) {
                let item = eligibleGroceries[n];

                if (usedGroceryIds.indexOf(item.grocery._id.toString()) !== -1) {
                    continue;
                }

                let itemCalories = item.nutrition.caloriesPerUnit;

                if (totalMealCalories + itemCalories <= targetCalories + tolerance) {
                    mealIngredients.push(item.grocery._id);
                    totalMealCalories = totalMealCalories + itemCalories;
                    usedGroceryIds.push(item.grocery._id.toString());

                    item.grocery.consumptionCount = item.grocery.consumptionCount + 1;
                    if (item.grocery.quantity > 0) {
                        item.grocery.quantity = item.grocery.quantity - 1;
                    }
                    if (item.grocery.quantity === 0) {
                        item.grocery.status = 'consumed';
                    }
                    await item.grocery.save();
                }

                if (totalMealCalories >= targetCalories - tolerance) {
                    break;
                }
            }

            let meal = new Meal({
                name: mealType.charAt(0).toUpperCase() + mealType.slice(1) + ' Plan',
                ingredients: mealIngredients,
                mealType: mealType,
                plannedDate: today,
                totalCalories: totalMealCalories,
                cooked: false
            });
            await meal.save();
            createdMeals.push(meal);
        }

        let totalPlannedCalories = 0;
        for (let p = 0; p < createdMeals.length; p++) {
            totalPlannedCalories = totalPlannedCalories + createdMeals[p].totalCalories;
        }

        let metTarget = Math.abs(totalPlannedCalories - dailyCalories) <= dailyCalories * 0.1;

        let mealIds = [];
        for (let q = 0; q < createdMeals.length; q++) {
            mealIds.push(createdMeals[q]._id);
        }

        let nutritionLog = new DailyNutritionLog({
            user: userId,
            date: today,
            totalCaloriesPlanned: totalPlannedCalories,
            meals: mealIds,
            metCalorieTarget: metTarget
        });
        await nutritionLog.save();

        let populatedMeals = await Meal.find({ _id: { $in: mealIds } }).populate('ingredients');

        res.json({
            message: 'Daily meal plan generated',
            user: user.name,
            dailyCalorieTarget: dailyCalories,
            totalCaloriesPlanned: totalPlannedCalories,
            metCalorieTarget: metTarget,
            calorieDistribution: distribution,
            meals: populatedMeals,
            nutritionLog: nutritionLog
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let getNutritionLogs = async function (req, res) {
    try {
        let userId = req.params.userId;
        let logs = await DailyNutritionLog.find({ user: userId })
            .populate('meals')
            .populate('user');
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    generateMealPlan: generateMealPlan,
    getNutritionLogs: getNutritionLogs
};
