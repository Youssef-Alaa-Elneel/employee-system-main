const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

//  Encryption 
// السطر ده بيشتغل لوحده قبل ما الداتا تتحفظ في الداتابيز عشان يشفر الباسورد
//  التعديل هنا: شيلنا كلمة next من الأقواس ومن الكود جوا 
userSchema.pre('save', async function() {
    // لو الباسورد متعدلش ميعملش حاجة ويكمل
    if (!this.isModified('password')) return;

    // تشفير الباسورد
    this.password = await bcrypt.hash(this.password, 10);
});


module.exports = mongoose.model('User', userSchema);
