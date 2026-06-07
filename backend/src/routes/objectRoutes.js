const express = require('express');
const router = express.Router();
const { 
  getAllObjects, getObjectById, createObject, updateObject, deleteObject,
  getMyObjects, getAdminObjects, approveObject, rejectObject
} = require('../controllers/objectController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const optionalAuth = (req, res, next) => {
  const jwt = require('jsonwebtoken');
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    const token = req.headers.authorization.split(' ')[1];
    try {
      req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch (e) {}
  }
  next();
};

router.get('/', optionalAuth, getAllObjects);
router.get('/my/list', protect, getMyObjects);
router.get('/admin/objects', protect, admin, getAdminObjects);
router.get('/:id', optionalAuth, getObjectById);

router.post('/', protect, createObject);
router.put('/:id', protect, updateObject);
router.delete('/:id', protect, admin, deleteObject);

router.patch('/:id/approve', protect, admin, approveObject);
router.patch('/:id/reject', protect, admin, rejectObject);

module.exports = router;
