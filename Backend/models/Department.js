const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a department name'], 
        unique: true 
    },
    description: {
        type: String,
        default: 'No description provided'
    }
}, { timestamps: true }); // timestamps بتسجل تاريخ الإنشاء والتعديل أوتوماتيك

module.exports = mongoose.model('Department', departmentSchema);
