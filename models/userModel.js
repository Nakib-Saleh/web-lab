let mongoose = require('mongoose');

let userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        type: String
    },
    householdSize: {
        type: Number,
        required: true
    },
    dietaryPreferences: {
        type: [String]
    },
    dietaryRestrictions: {
        type: [String]
    },
    height: {
        type: Number,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    profileImage: {
        url: String,
        publicId: String
    }
});

let User = mongoose.model('User', userSchema);
module.exports = User;
