const Salary = require('../models/Salary');

// إضافة راتب لموظف
const addSalary = async (req, res) => {
    try {
        const salary = await Salary.create(req.body);
        res.status(201).json({ success: true, data: salary });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// جلب الرواتب
const getSalaries = async (req, res) => {
    try {
        const salaries = await Salary.find().populate('employee', 'firstName lastName');
        res.status(200).json({ success: true, data: salaries });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { addSalary, getSalaries };
