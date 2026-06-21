import express from 'express';
import {
  createProperty,
  getProperties,
  getMyProperties,
  getPropertyById,
  updateProperty,
  deleteProperty
} from '../controllers/propertyController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateProperty } from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/', getProperties);

// Protected routes (require valid JWT)
router.get('/my', protect, getMyProperties);
router.post('/', protect, validateProperty, createProperty);
router.put('/:id', protect, validateProperty, updateProperty);
router.delete('/:id', protect, deleteProperty);

// Public dynamic routes (placed last)
router.get('/:id', getPropertyById);

export default router;
