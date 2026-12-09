const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const {
    addVehicle, getVehicles} = require("../controller/vehiclecontroller");

router.post( "/add",authmiddleware, authorizedrole("owner"), addVehicle);

router.get("/get",authmiddleware,getVehicles);

module.exports = router;