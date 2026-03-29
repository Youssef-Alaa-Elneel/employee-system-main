const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // السطر ده بيروح يقرأ اللينك من ملف الـ .env ويتصل بالداتابيز
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); // لو حصل مشكلة اقفل السيرفر
    }
};

module.exports = connectDB; 
