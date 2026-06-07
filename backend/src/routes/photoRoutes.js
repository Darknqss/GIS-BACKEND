const express = require('express');
const router = express.Router();
const { 
  getPhotosByObject, addPhotoToObject, deletePhoto 
} = require('../controllers/photoController');
const { protect } = require('../middleware/authMiddleware');

router.get('/objects/:objectId/photos', getPhotosByObject);
router.post('/objects/:objectId/photos', protect, addPhotoToObject);
router.delete('/photos/:id', protect, deletePhoto);

module.exports = router;
