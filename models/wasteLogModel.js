let mongoose = require('mongoose');

let wasteLogSchema = new mongoose.Schema({
    groceryItem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'GroceryItem'
    },
    wastedQuantity: {
        type: Number
    },
    reason: {
        type: String,
        enum: ['expired', 'spoiled', 'forgotten', 'overcooked']
    },
    date: {
        type: Date,
        default: Date.now
    }
});

let WasteLog = mongoose.model('WasteLog', wasteLogSchema);
module.exports = WasteLog;