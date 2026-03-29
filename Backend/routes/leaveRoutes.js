const express = require('express');
const router = express.Router();
const { requestLeave, updateLeaveStatus, getLeaves } = require('../controllers/leaveController');

router.post('/', requestLeave);
router.get('/', getLeaves);
router.put('/:id/status', updateLeaveStatus); 

module.exports = router;
