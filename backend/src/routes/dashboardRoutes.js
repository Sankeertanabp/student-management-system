import { Router } from 'express';
import Student from '../models/Student.js';
import Attendance from '../models/Attendance.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.get('/summary', protect, asyncHandler(async (req, res) => {
  const [totalStudents, activeStudents, inactiveStudents, attendanceCount, recentStudents] = await Promise.all([
    Student.countDocuments(),
    Student.countDocuments({ status: 'Active' }),
    Student.countDocuments({ status: 'Inactive' }),
    Attendance.countDocuments(),
    Student.find().sort({ createdAt: -1 }).limit(5).select('name rollNumber department status createdAt')
  ]);
  res.json({ totalStudents, activeStudents, inactiveStudents, attendanceCount, recentStudents });
}));
export default router;
