import express from 'express';
import {
    getMyShop,
    listShops,
    createShop,
    updateMyShop,
    getShopById
} from '../controllers/shopController.js';
import { protect } from '../middleware/authMiddleware.js';
<<<<<<< HEAD
import { uploadAvatar, validateUploadedImages } from '../utils/upload.js';
=======
import { uploadAvatar, validateUploadedImages, storeUploadedImages } from '../utils/upload.js';
>>>>>>> main

const router = express.Router();

router.get('/my', protect, getMyShop);
<<<<<<< HEAD
router.post('/', protect, uploadAvatar, validateUploadedImages, createShop);
router.put('/my', protect, uploadAvatar, validateUploadedImages, updateMyShop);
=======
router.get('/', listShops);
router.post('/', protect, uploadAvatar, validateUploadedImages, storeUploadedImages, createShop);
router.put('/my', protect, uploadAvatar, validateUploadedImages, storeUploadedImages, updateMyShop);
>>>>>>> main
router.get('/:id', getShopById);

export default router;
