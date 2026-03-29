const Employee = require('../models/Employee');

// إضافة موظف جديد
const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json({ success: true, data: employee });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }

    // إرسال إشعار لحظي
req.app.get('io').emit('new_employee', { message: `New employee added: ${employee.firstName}` });

};

// جلب كل الموظفين (مع بيانات القسم بتاعهم)
const getEmployees = async (req, res) => {
    try {
        // populate('department') دي بتجيب تفاصيل القسم بدل ما تجيب الـ ID بتاعه بس
        const employees = await Employee.find().populate('department', 'name');
        res.status(200).json({ success: true, count: employees.length, data: employees });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { createEmployee, getEmployees };
