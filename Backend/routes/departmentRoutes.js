const express = require('express');
const router = express.Router();
const { createDepartment, getDepartments } = require('../controllers/departmentController');

router.route('/').post(createDepartment).get(getDepartments);

module.exports = router;
