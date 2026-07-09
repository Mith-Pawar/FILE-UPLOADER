const express=require('express');
const app=express();
const path=require('path');
const multer = require("multer");
const fs = require('fs');

// Create uploads folder if it doesn't exist
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads');
    },
    // Generate a unique filename for each uploaded file
    filename: function (req, file, cb) {
       return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }   
});
const upload = multer({ storage: storage });
app.set("view engine", "ejs");
app.set("views",path.resolve('./views'));
app.use(express.json());
app.use(express.urlencoded({extended:false}));

const port=3000;
app.get('/',(req,res)=>{
    res.render('homepage');
});
app.post('/upload', upload.single('profileImage'), (req,res)=>{
    console.log(req.file);
    console.log(req.body);
    res.redirect("/");
});
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});