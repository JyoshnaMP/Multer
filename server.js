//  // app.js

// const express = require('express');
// const multer = require('multer');
// const path = require('path');

// const app = express();

// // Configure storage engine and filename
// const storage = multer.diskStorage({
//   destination: './uploads/',
//   filename: function(req, file, cb) {
//     cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
//   }
// });

// // Initialize upload middleware and add file size limit
// const upload = multer({
//   storage: storage,
//   limits: { fileSize: 1000000 } // 1MB file size limit
// }).single('myFile'); // 'myFile' is the name attribute of the file input field

// // File upload route
// app.post('/upload', (req, res) => {
//   upload(req, res, (err) => {
//      if (err) {
//        console.error(err);
//        return res.status(500).json({ error: err });
//       }
//      if (!req.file) {
//         return res.status(400).json({ error: 'Please send file' });
//       }
//       console.log(req.file);
//       res.send('File uploaded!');
//   });
// });

// app.listen(3000, () => console.log('Server started on port http://localhost:3000/upload'));


// // app.js 
// const express = require('express');
// const multer = require('multer');

// const app = express();

// // Step 1: Setup storage (basic default folder)
// const upload = multer({ dest: './uploads/' }).single('myFile');

// // Step 2: Create the POST route
// app.post('/upload', (req, res) => {
//   upload(req, res, (err) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).send('Something went wrong');
//     }
//     if (!req.file) {
//       return res.status(400).send('Please send a file!');
//     }
//     console.log(req.file);
//     res.send('File uploaded!');
//   });
// });

// app.listen(3000, () => console.log('Server started on http://localhost:3000/upload'));


// // app.js
// const express = require('express');
// const multer = require('multer');

// const app = express();

// // Step 1: Setup storage (basic default folder)
// const upload = multer({ dest: './uploads/' }).single('myFile');

// // Step 2: Create the POST route
// app.post('/upload', (req, res) => {
//   upload(req, res, (err) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).send('Something went wrong');
//     }
//     if (!req.file) {
//       return res.status(400).send('Please send a file!');
//     }

//     const fileSizeKB = (req.file.size / 1024).toFixed(2); // Convert bytes to KB

//     console.log(req.file);
//     res.send(`File uploaded successfully! Size: ${fileSizeKB} KB`);
//   });
// });

// app.listen(3000, () =>
//   console.log('Server started on http://localhost:3000/upload')
// );


// const express = require('express');
// const app = express();
// const multer = require('multer');
// const upload = multer({dest:'./uploads'}).single('myFile');
// app.post('/upload', (req,res)=>{
//     upload(req,res, (err)=>{
//         if(err){
//             console.error(err);
//             return res.status(500).send('Sorry something went wrong.');
//         }
//         if(!req.file){
//             return res.status(400).send('Please send a file');
//         }
//         console.log(req.file);
//         res.send('file uploaded');
//     });
// });
// app.listen(3000, ()=>{console.log('server started on http://localhost:3000/upload')});


const express = require('express');
const multer = require('multer');

const app = express();

const upload = multer({ dest: './uploads' }).single('myFile');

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
    res.send('File uploaded');
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
