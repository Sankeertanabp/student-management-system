import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Student from '../models/Student.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.use(protect);
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  next();
};
const studentRules = [
  body('name').trim().notEmpty().withMessage('Student name is required.'),
  body('email').isEmail().withMessage('A valid email is required.'),
  body('rollNumber').trim().notEmpty().withMessage('Roll number is required.'),
  body('department').trim().notEmpty().withMessage('Department is required.'),
  body('year').isInt({ min: 1, max: 6 }).withMessage('Year must be between 1 and 6.'),
  body('status').optional().isIn(['Active', 'Inactive'])
];

router.get('/', asyncHandler(async (req, res) => {
  const { search = '', department, status, page = 1, limit = 100 } = req.query;
  const filter = {};
  if (search) filter.$or = ['name', 'email', 'rollNumber'].map((key) => ({ [key]: { $regex: search, $options: 'i' } }));
  if (department) filter.department = department;
  if (status) filter.status = status;
  const safeLimit = Math.min(Math.max(Number(limit) || 100, 1), 100);
  const safePage = Math.max(Number(page) || 1, 1);
  const [students, total] = await Promise.all([
    Student.find(filter).sort({ createdAt: -1 }).skip((safePage - 1) * safeLimit).limit(safeLimit),
    Student.countDocuments(filter)
  ]);
  res.json({ students, pagination: { total, page: safePage, pages: Math.ceil(total / safeLimit) } });
}));

router.post('/', studentRules, validate, asyncHandler(async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ student, message: 'Student added successfully.' });
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found.' });
  res.json({ student });
}));

router.put('/:id', studentRules, validate, asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!student) return res.status(404).json({ message: 'Student not found.' });
  res.json({ student, message: 'Student updated successfully.' });
}));

router.delete('/:id', adminOnly, asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found.' });
  res.json({ message: 'Student deleted successfully.' });
}));

export default router;
