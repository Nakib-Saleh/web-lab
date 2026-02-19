let mongoose = require('mongoose');

let groceryItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['vegetable', 'fruit', 'dairy', 'meat', 'grain', 'snack']
    },
    quantity: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        enum: ['g', 'kg', 'pcs', 'litre']
    },
    purchaseDate: {
        type: Date
    },
    expiryDate: {
        type: Date,
        required: true
    },
    storageType: {
        type: String,
        enum: ['fridge', 'freezer', 'pantry']
    },
    images: {
        url: String,
        publicId: String
    },
    consumptionCount: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['available', 'consumed', 'expired', 'donated'],
        default: 'available'
    }
});

let GroceryItem = mongoose.model('GroceryItem', groceryItemSchema);
module.exports = GroceryItem;