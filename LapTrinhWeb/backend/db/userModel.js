const mongoose = require("mongoose");
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please provide a username!"],
        unique: [true, "Username already exists"],
    },
    password: {
        type: String,
        required: [true, "Please provide a password!"],
    }
});
module.exports = mongoose.models.Users || mongoose.model("Users", UserSchema);