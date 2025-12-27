const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
     fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
     destination: (req, file, cb) => {
          cb(null, './uploads');
     },
     filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e5) + path.extname(file.originalname);
          cb(null, uniqueName);
     }
});

const upload = multer({
     storage,
     limits: {
          fileSize: 5 * 1024 * 1024 // 5MB limit
     },
     fileFilter: (req, file, cb) => {
          const allowedTypes = /jpeg|jpg|png|gif|webp/;
          const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
          const mimetype = allowedTypes.test(file.mimetype);

          if (extname && mimetype) {
               cb(null, true);
          } else {
               cb(new Error('Only image files are allowed'));
          }
     }
});

module.exports = upload;
