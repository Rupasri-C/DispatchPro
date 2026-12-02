const express = require("express");
const router = express.Router();

const { addVehicle, getVehicles } = require("../controller/vehiclecontroller");

router.post("/add", addVehicle);

router.get("/get", getVehicles);

module.exports = router;