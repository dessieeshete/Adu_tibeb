// server/middleware/uploadMiddleware.js
const multer = require("multer");
const path = require("path");
const fs = require("fs"); // Node.js File System module

// Ensure the uploads directory exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Set storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); // Store files in the 'uploads' directory
  },
  filename: function (req, file, cb) {
    // file.fieldname: the name of the form field (e.g., 'image')
    // Date.now(): unique timestamp
    // path.extname(file.originalname): original file extension
    cb(
      null,
      file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    );
  },
});

// Check File Type
function checkFileType(file, cb) {
  // Allowed file extensions
  const filetypes = /jpeg|jpg|png|gif/;
  // Check extension
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  // Check mime type
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb("Error: Only images (JPEG, JPG, PNG, GIF) are allowed!");
  }
}

// Initialize upload middleware
// .single('image') means it expects a single file with the field name 'image'
const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB file size limit
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

module.exports = upload;
