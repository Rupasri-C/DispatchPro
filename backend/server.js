const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");

connectDB();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware");
const limiter=require("./middleware/ratelimitmiddleware")

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://dispatch-pro-mqma-ebon.vercel.app"
];

const corsOptions = {
    origin: function(origin, callback) {
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by cors"));
        }
    },
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

app.use(express.json());

app.use(limiter)
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/vehicle", vehicleRoutes);

app.use(errormiddleware);

console.log("User Routes connected");

app.listen(5001, () => {
    console.log("Server is running on 5001");
    console.log("Success!");
});
