const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads');
  },
  filename: (req, file, cb) => {
    // Save file with original name
    cb(null, file.originalname);
  },
});

const upload = multer({ storage }).single('myFile');

app.post('/upload', (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Sorry something went wrong.');
    }

    if (!req.file) {
      return res.status(400).send('Please send a file');
    }

    console.log(req.file);
    res.send(`File uploaded as ${req.file.originalname}`);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
