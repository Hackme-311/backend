const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username: String,
    email: String,
    phone: String,
    city: String,
    dob: String,
    password: String,
});

module.exports = mongoose.model("User", UserSchema);
