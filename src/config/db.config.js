const mongoose = require('mongoose');
const url = process.env.MONGODB_URL;

const connectToDB = async () => {
    try {
        await mongoose.connect(url)  
        console.log("Connected to MongoDB Atlas with Mongoose!");   
    } catch (error) {
        console.log("Error connecting to MongoDB Atlas with Mongoose:", error)
    }
}

module.exports = connectToDB