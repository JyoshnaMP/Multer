// app.js
const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

// Configure storage engine and filename
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: function(req, file, cb) {

    // ✅ Replace spaces with hyphens in original filename
    const cleanName = file.originalname.replace(/\s+/g, '-');

    cb(
      null,
      file.fieldname +
        '-' +
        Date.now() +
        path.extname(cleanName) // ✅ ext from cleaned filename
    );
  }
});

// Initialize upload middleware and add file size limit
const upload = multer({
  storage: storage,
  limits: { fileSize: 1000000 } // 1MB limit
}).single('myFile');

// File upload route
app.post('/upload', (req, res) => {
  upload(req, res, (err) => {

    if (err && err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).send('File size too large! Max allowed is 1MB.');
    }

    if (err) {
      console.error(err);
      return res.status(500).send('Something went wrong!');
    }

    if (!req.file) {
      return res.status(400).send('Please upload a file!');
    }

    console.log(req.file);
    res.send('File uploaded with cleaned name!');
  });
});

app.listen(3000, () =>
  console.log('Server started on http://localhost:3000/upload')
);
