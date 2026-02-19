let GroceryItem = require('../models/groceryItemModel');
let WasteLog = require('../models/wasteLogModel');

let detectForgottenItems = async function (req, res) {
    try {
        let today = new Date();

        let forgottenItems = await GroceryItem.find({
            expiryDate: { $lt: today },
            consumptionCount: 0,
            status: 'available'
        });

        for (let i = 0; i < forgottenItems.length; i++) {
            let item = forgottenItems[i];

            item.status = 'expired';
            await item.save();

            let wasteLog = new WasteLog({
                groceryItem: item._id,
                wastedQuantity: item.quantity,
                reason: 'forgotten',
                date: new Date()
            });
            await wasteLog.save();
        }

        res.json({
            message: 'Forgotten items detected and logged',
            count: forgottenItems.length,
            items: forgottenItems
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let getDonationSuggestions = async function (req, res) {
    try {
        let today = new Date();
        let twoDaysLater = new Date();
        twoDaysLater.setDate(today.getDate() + 2);

        let donationItems = await GroceryItem.find({
            expiryDate: { $gte: today, $lte: twoDaysLater },
            storageType: { $ne: 'freezer' },
            status: 'available'
        });

        res.json({
            message: 'Items suggested for donation',
            count: donationItems.length,
            items: donationItems
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let markAsDonated = async function (req, res) {
    try {
        let itemId = req.params.id;

        let item = await GroceryItem.findById(itemId);
        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }

        item.status = 'donated';
        await item.save();

        res.json({
            message: 'Item marked as donated',
            item: item
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

let getWasteLogs = async function (req, res) {
    try {
        let logs = await WasteLog.find().populate('groceryItem');
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    detectForgottenItems: detectForgottenItems,
    getDonationSuggestions: getDonationSuggestions,
    markAsDonated: markAsDonated,
    getWasteLogs: getWasteLogs
};
