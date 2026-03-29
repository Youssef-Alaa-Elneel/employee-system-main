const express = require('express');
const router = express.Router();
const { createEmployee, getEmployees } = require('../controllers/employeeController');

router.route('/').post(createEmployee).get(getEmployees);

module.exports = router;
