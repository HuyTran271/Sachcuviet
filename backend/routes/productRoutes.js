import express from 'express';
import {
    listProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';
<<<<<<< HEAD
import { uploadProductImages, validateUploadedImages } from '../utils/upload.js';
=======
import { uploadProductImages, validateUploadedImages, storeUploadedImages } from '../utils/upload.js';
>>>>>>> main

const router = express.Router();

router.get('/', listProducts);
router.get('/:id', getProductById);
<<<<<<< HEAD
router.post('/', protect, uploadProductImages, validateUploadedImages, createProduct);
router.put('/:id', protect, uploadProductImages, validateUploadedImages, updateProduct);
=======
router.post('/', protect, uploadProductImages, validateUploadedImages, storeUploadedImages, createProduct);
router.put('/:id', protect, uploadProductImages, validateUploadedImages, storeUploadedImages, updateProduct);
>>>>>>> main
router.delete('/:id', protect, deleteProduct);

export default router;
