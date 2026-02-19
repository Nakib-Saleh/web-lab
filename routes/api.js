let express = require('express');
let router = express.Router();

let crudController = require('../controllers/crudController');
let wasteController = require('../controllers/wasteController');
let mealPlanController = require('../controllers/mealPlanController');
let upload = require('../config/multer');

router.post('/users', upload.single('profileImage'), crudController.createUser);
router.get('/users', crudController.getUsers);
router.get('/users/:id', crudController.getUserById);
router.put('/users/:id', upload.single('profileImage'), crudController.updateUser);
router.delete('/users/:id', crudController.deleteUser);

router.post('/groceries', crudController.createGroceryItem);
router.get('/groceries', crudController.getGroceryItems);
router.get('/groceries/:id', crudController.getGroceryItemById);
router.put('/groceries/:id', crudController.updateGroceryItem);
router.delete('/groceries/:id', crudController.deleteGroceryItem);

router.post('/nutrition', crudController.createNutritionInfo);
router.get('/nutrition', crudController.getNutritionInfos);
router.get('/nutrition/:id', crudController.getNutritionInfoById);
router.put('/nutrition/:id', crudController.updateNutritionInfo);
router.delete('/nutrition/:id', crudController.deleteNutritionInfo);

router.get('/waste/forgotten', wasteController.detectForgottenItems);
router.get('/waste/donations', wasteController.getDonationSuggestions);
router.put('/waste/donate/:id', wasteController.markAsDonated);
router.get('/waste/logs', wasteController.getWasteLogs);

router.post('/mealplan/:userId', mealPlanController.generateMealPlan);
router.get('/mealplan/:userId/logs', mealPlanController.getNutritionLogs);

module.exports = router;
