const express = require('express');
const router = express.Router();
const { addSalary, getSalaries } = require('../controllers/salaryController');

router.route('/').post(addSalary).get(getSalaries);

module.exports = router;
