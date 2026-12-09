
require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI?.trim();

        if (!mongoURI) {
            throw new Error("MongoDB URI missing in .env");
        }

        console.log("Testing MongoDB URI...");

        // Check URI without showing password
        const parsedURI = new URL(mongoURI);

        const safeURI = mongoURI.replace(
            /\/\/([^:]+):([^@]+)@/,
            "//$1:********@"
        );

        console.log("Safe MongoDB URI:", safeURI);
        console.log("Parsed Host:", parsedURI.hostname);
        console.log("Parsed Database:", parsedURI.pathname);
        console.log("Mongoose:", mongoose.version);

        // MongoDB connection
        await mongoose.connect(mongoURI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully!");

    } catch (error) {
        console.log("Connection Failed:", error);
        console.log("Error Name:", error.name);
        console.log("Error Message:", error.message);
    }
};

module.exports = connectDB;
