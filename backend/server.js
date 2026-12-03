const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

connectDB();

const authRoutes=require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const errormiddleware=require("./middleware/errorhandlingmiddleware");

const app = express();


app.use(cors());
app.use(express.json());
app.use(errormiddleware);

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/vehicle", vehicleRoutes);

console.log("User Routes connected");
app.listen(5001, () => {
    console.log("Server is running on 5001");
    console.log("Success!");
});