const Vehicle = require("../models/vehicle");

const addVehicle = async (req, res) => {
    try {

        const { vehicleName, vehicleNumber, vehicleType, capacity, price } = req.body;

        const data = new Vehicle({
            vehicleName,
            vehicleNumber,
            vehicleType,
            capacity,
            price
        });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Vehicle added successfully",
            data: data
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Vehicle addition failed",
            data: error.message
        });

    }
};


const getVehicles = async (req, res) => {
    try {

        const vehicles = await Vehicle.find();

        res.status(200).json({
            success: true,
            message: "Vehicles fetched successfully",
            data: vehicles
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Failed to fetch vehicles",
            data: error.message
        });

    }
};


module.exports = { addVehicle, getVehicles };