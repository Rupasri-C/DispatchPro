const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");

const app = express();


app.use(cors());
app.use(express.json());


app.use("/api/user", userRoutes);
app.use("/api/vehicle", vehicleRoutes);


connectDB();


app.listen(5001, () => {
    console.log("Server is running on 5001");
    console.log("Success!!");
});