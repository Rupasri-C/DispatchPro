const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({

    vehicleName: {
        type: String,
        required: true
    },

    vehicleNumber: {
        type: String,
        required: true,
        unique: true
    },

    vehicleType: {
        type: String,
        required: true
    },

    capacity: {
        type: Number,
        required: true
    },

    price: {
        type: Number,
        required: true
    }

});

module.exports = mongoose.model("Vehicle", vehicleSchema);