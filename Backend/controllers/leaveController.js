const LeaveRequest = require('../models/LeaveRequest');

// الموظف بيقدم طلب إجازة
const requestLeave = async (req, res) => {
    try {
        const leave = await LeaveRequest.create(req.body);
        res.status(201).json({ success: true, data: leave });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// الـ HR بيوافق أو يرفض
const updateLeaveStatus = async (req, res) => {
    try {
        const { status } = req.body; // لازم تبعت Approved أو Rejected
        const leave = await LeaveRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.status(200).json({ success: true, data: leave });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// جلب كل طلبات الإجازات المتاحة
const getLeaves = async (req, res) => {
    try {
        const leaves = await LeaveRequest.find().populate('employee', 'firstName lastName position');
        res.status(200).json({ success: true, count: leaves.length, data: leaves });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { requestLeave, updateLeaveStatus, getLeaves };
