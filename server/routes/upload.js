const express = require('express');
const multer = require('multer');
const { cloudinary } = require('../utils/cloudinary');

/**
 * ROUTE: Image Upload Endpoint
 * Handles file uploads to Cloudinary
 */

const router = express.Router();

// Configure multer for temporary file storage
const upload = multer({ 
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, and WebP allowed.'));
    }
  }
});

/**
 * POST /api/upload/upload
 * Upload image file to Cloudinary
 */
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    try {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'dish-management',
        resource_type: 'auto',
        quality: 'auto',
        fetch_format: 'auto'
      });

      // Clean up temporary file
      const fs = require('fs').promises;
      try {
        await fs.unlink(req.file.path);
      } catch (err) {
        console.log('Temp file cleanup skipped');
      }

      res.status(200).json({
        success: true,
        message: 'Image uploaded successfully',
        imageUrl: result.secure_url,
        publicId: result.public_id
      });
    } catch (error) {
      throw error;
    }
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: `File upload failed: ${error.message}`
    });
  }
});

/**
 * POST /api/upload/upload/url
 * Upload image from URL to Cloudinary
 */
router.post('/upload/url', async (req, res) => {
  try {
    const { imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'Image URL is required'
      });
    }

    try {
      // Validate URL format
      new URL(imageUrl);
    } catch (err) {
      return res.status(400).json({
        success: false,
        message: 'Invalid image URL'
      });
    }

    console.log('Uploading URL to Cloudinary:', imageUrl);

    // Use fetch upload which doesn't require Cloudinary to access the URL
    const result = await cloudinary.uploader.upload(`fetch:${imageUrl}`, {
      folder: 'dish-management',
      resource_type: 'auto',
      quality: 'auto',
      fetch_format: 'auto',
      timeout: 60000
    });

    res.status(200).json({
      success: true,
      message: 'Image uploaded successfully',
      imageUrl: result.secure_url,
      publicId: result.public_id
    });
  } catch (error) {
    console.error('URL upload error:', error);
    res.status(500).json({
      success: false,
      message: `URL upload failed: ${error.message}`
    });
  }
});

module.exports = router;
