const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName: { type: String, require: true },
    email: { type: String, require: true },
    phoneNumber: { type: String },
    password: { type: String, require: true },
    address: { type: String, require: true },
    accountStatus: { type: String, default: "Active" }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);