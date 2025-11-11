// server/src/services/storageService.js

const fs = require('fs');
const path = require('path');
const multer = require('multer');

// Set up storage configuration for multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = path.join(__dirname, '../../uploads');
        fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

// Initialize multer with the storage configuration
const upload = multer({ storage: storage });

// Function to handle file uploads
const uploadFile = (req, res) => {
    upload.single('file')(req, res, (err) => {
        if (err) {
            return res.status(500).json({ message: 'File upload failed', error: err });
        }
        res.status(200).json({ message: 'File uploaded successfully', file: req.file });
    });
};

// Function to delete a file
const deleteFile = (filePath) => {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.error('File deletion failed:', err);
        } else {
            console.log('File deleted successfully:', filePath);
        }
    });
};

// Function to get the list of uploaded files
const getUploadedFiles = (req, res) => {
    const dir = path.join(__dirname, '../../uploads');
    fs.readdir(dir, (err, files) => {
        if (err) {
            return res.status(500).json({ message: 'Unable to retrieve files', error: err });
        }
        res.status(200).json({ files });
    });
};

module.exports = {
    uploadFile,
    deleteFile,
    getUploadedFiles
};