const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// تسجيل مستخدم جديد
exports.register = async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, message: "User registered!" });
};

// تسجيل الدخول (Login)
exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    // مقارنة الباسورد المتشفر
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id }, 'secret_key_123', { expiresIn: '1h' });
    res.status(200).json({ success: true, token });
};
