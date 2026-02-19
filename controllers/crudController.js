let User = require('../models/userModel');
let GroceryItem = require('../models/groceryItemModel');
let NutritionInfo = require('../models/nutritionInfoModel');

let createUser = async function (req, res) {
    try {
        let userData = req.body;

        if (req.file) {
            userData.profileImage = {
                url: '/uploads/' + req.file.filename
            };
        }

        let user = new User(userData);
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

let getUsers = async function (req, res) {
    try {
        let users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let getUserById = async function (req, res) {
    try {
        let user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let updateUser = async function (req, res) {
    try {
        let updateData = req.body;

        if (req.file) {
            updateData.profileImage = {
                url: '/uploads/' + req.file.filename
            };
        }

        let user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

let deleteUser = async function (req, res) {
    try {
        let user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let createGroceryItem = async function (req, res) {
    try {
        let item = new GroceryItem(req.body);
        await item.save();
        res.status(201).json(item);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

let getGroceryItems = async function (req, res) {
    try {
        let items = await GroceryItem.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let getGroceryItemById = async function (req, res) {
    try {
        let item = await GroceryItem.findById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let updateGroceryItem = async function (req, res) {
    try {
        let item = await GroceryItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

let deleteGroceryItem = async function (req, res) {
    try {
        let item = await GroceryItem.findByIdAndDelete(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }
        res.json({ message: 'Item deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let createNutritionInfo = async function (req, res) {
    try {
        let info = new NutritionInfo(req.body);
        await info.save();
        res.status(201).json(info);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

let getNutritionInfos = async function (req, res) {
    try {
        let infos = await NutritionInfo.find();
        res.json(infos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let getNutritionInfoById = async function (req, res) {
    try {
        let info = await NutritionInfo.findById(req.params.id);
        if (!info) {
            return res.status(404).json({ error: 'Nutrition info not found' });
        }
        res.json(info);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let updateNutritionInfo = async function (req, res) {
    try {
        let info = await NutritionInfo.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!info) {
            return res.status(404).json({ error: 'Nutrition info not found' });
        }
        res.json(info);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

let deleteNutritionInfo = async function (req, res) {
    try {
        let info = await NutritionInfo.findByIdAndDelete(req.params.id);
        if (!info) {
            return res.status(404).json({ error: 'Nutrition info not found' });
        }
        res.json({ message: 'Nutrition info deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createUser: createUser,
    getUsers: getUsers,
    getUserById: getUserById,
    updateUser: updateUser,
    deleteUser: deleteUser,
    createGroceryItem: createGroceryItem,
    getGroceryItems: getGroceryItems,
    getGroceryItemById: getGroceryItemById,
    updateGroceryItem: updateGroceryItem,
    deleteGroceryItem: deleteGroceryItem,
    createNutritionInfo: createNutritionInfo,
    getNutritionInfos: getNutritionInfos,
    getNutritionInfoById: getNutritionInfoById,
    updateNutritionInfo: updateNutritionInfo,
    deleteNutritionInfo: deleteNutritionInfo
};