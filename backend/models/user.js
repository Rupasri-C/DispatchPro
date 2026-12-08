const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must be more than 3 letters"]
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true,
        minlength: [6, "Email must be more than 6 characters"]
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "owner", "company"],
        default: "company"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
});

module.exports = mongoose.model("User", userSchema);