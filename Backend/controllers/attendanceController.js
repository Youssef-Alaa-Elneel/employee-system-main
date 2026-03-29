const Attendance = require('../models/Attendance');

// تسجيل حضور (Check-in)
const checkIn = async (req, res) => {
    try {
        const { employeeId } = req.body;
        const today = new Date().toISOString().split('T')[0];

        // بنتأكد إن الموظف مسجلش حضور النهاردة قبل كده
        const existingRecord = await Attendance.findOne({ employee: employeeId, date: today });
        if (existingRecord) {
            return res.status(400).json({ success: false, message: 'You already checked in today!' });
        }

        const attendance = await Attendance.create({
            employee: employeeId,
            date: today,
            checkIn: new Date() 
        });
        res.status(201).json({ success: true, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// تسجيل انصراف (Check-out)
const checkOut = async (req, res) => {
    try {
        const { employeeId } = req.body;
        const today = new Date().toISOString().split('T')[0];

        // بندور على سجل الحضور بتاع النهاردة
        const attendance = await Attendance.findOne({ employee: employeeId, date: today });
        if (!attendance) {
            return res.status(400).json({ success: false, message: 'You did not check in today!' });
        }

        // بنحدث وقت الانصراف
        attendance.checkOut = new Date();
        await attendance.save();

        res.status(200).json({ success: true, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// جلب سجلات الحضور
const getAttendance = async (req, res) => {
    try {
        const records = await Attendance.find().populate('employee', 'firstName lastName');
        res.status(200).json({ success: true, count: records.length, data: records });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { checkIn, checkOut, getAttendance };
