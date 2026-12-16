import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Attendance from '../models/Attendance.js';
import Student from '../models/Student.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.use(protect);
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  next();
};

router.get('/', asyncHandler(async (req, res) => {
  const records = await Attendance.find().populate('student', 'name rollNumber department').populate('markedBy', 'name').sort({ date: -1, createdAt: -1 }).limit(100);
  res.json({ records });
}));

router.post('/', [
  body('studentId').isMongoId().withMessage('Select a valid student.'),
  body('date').isISO8601().withMessage('Enter a valid date.'),
  body('status').isIn(['Present', 'Absent', 'Late']).withMessage('Select a valid attendance status.')
], validate, asyncHandler(async (req, res) => {
  const student = await Student.findById(req.body.studentId);
  if (!student) return res.status(404).json({ message: 'Student not found.' });
  const record = await Attendance.create({
    student: student._id,
    date: new Date(`${req.body.date}T00:00:00.000Z`),
    status: req.body.status,
    markedBy: req.user._id
  });
  const populated = await record.populate('student', 'name rollNumber department');
  res.status(201).json({ record: populated, message: 'Attendance saved.' });
}));

export default router;
