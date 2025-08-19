// Import necessary modules
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");

// AWS S3 Client Configuration
const s3Client = new S3Client({
  region: process.env.AWS_S3_REGION,
  credentials: {
    accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY,
  },
});

// Image rules
const ImageRule = {
  logo: { height: 200, width: 200, maxSize: 300 * 1024, ext: [".jpg", ".jpeg", ".png"] },
  category: { height: 2000, width: 2000, maxSize: 400 * 1024, ext: [".jpg", ".jpeg", ".png"] },
  banner: { height: 2000, width: 2000, maxSize: 600 * 1024, ext: [".jpg", ".jpeg", ".png"] },
  favicon: { height: 200, width: 200, maxSize: 100 * 1024, ext: [".jpg", ".jpeg", ".png"] },
};

// Multer configuration
const upload = multer({
  storage: multer.memoryStorage(), // Store in memory to validate before saving
  fileFilter: (req, file, cb) => {
    const imageType = req.body.imageType;
    const rule = ImageRule[imageType];

    if (!rule) {
      return cb(new Error(`Invalid image type. Allowed types: ${Object.keys(ImageRule).join(', ')}`), false);
    }

    if (!rule.ext.includes(path.extname(file.originalname).toLowerCase())) {
      return cb(new Error(`Invalid file extension. Allowed: ${rule.ext.join(', ')}`), false);
    }

    cb(null, true);
  },
  limits: { fileSize: Math.max(...Object.values(ImageRule).map(rule => rule.maxSize)) },
});

// Validate image dimensions using Sharp
const validateImage = async (req, res, next) => {
  try {
    const { imageType } = req.body;
    const file = req.file;
    const { height, width, maxSize } = ImageRule[imageType];

    if (file.size > maxSize) {
      throw new Error(`File size exceeds ${maxSize / 1024} KB.`);
    }

    // Use sharp to get image metadata
    const metadata = await sharp(file.buffer).metadata();
    if (metadata.width > width || metadata.height > height) {
      throw new Error(`Invalid dimensions. Max: ${width}x${height}. Received: ${metadata.width}x${metadata.height}.`);
    }

    next();
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Upload file to S3
const uploadFileToS3 = async (file) => {
  const fileName = `${Date.now()}_${file.originalname.replace(/\s+/g, '_')}`;
  const params = {
    Bucket: process.env.AWS_S3_BUCKET_NAME,
    Key: fileName,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  await s3Client.send(new PutObjectCommand(params));
  return `https://${process.env.AWS_S3_BUCKET_NAME}.s3.${process.env.AWS_S3_REGION}.amazonaws.com/${fileName}`;
};






// Update image on S3 (delete old image and upload new one)
const updateImageOnS3 = async (newFile, oldImageUrl) => {
  try {
    // Extract the old image key from the URL
    const oldKey = oldImageUrl.split(`${process.env.AWS_S3_BUCKET_NAME}/`)[1];

    // Delete the old image from S3
    if (oldKey) {
      const deleteParams = {
        Bucket: process.env.AWS_S3_BUCKET_NAME,
        Key: oldKey,
      };
      await s3Client.send(new DeleteObjectCommand(deleteParams));
    }

    // Upload the new image to S3
    const newImageUrl = await uploadFileToS3(newFile);

    return newImageUrl;
  } catch (error) {
    throw new Error(`Failed to update image: ${error.message}`);
  }
};


module.exports = {
  upload,
  validateImage,
  uploadFileToS3,
  updateImageOnS3
};
