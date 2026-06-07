const express = require('express');
const router = express.Router();
const { 
  getAllTypes, getTypeById, createType, updateType, deleteType 
} = require('../controllers/typeController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/', getAllTypes);
router.get('/:id', getTypeById);
router.post('/', protect, admin, createType);
router.put('/:id', protect, admin, updateType);
router.delete('/:id', protect, admin, deleteType);

module.exports = router;
