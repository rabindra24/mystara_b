import dotenv from "dotenv";
import express from "express";
import connectDB from "./db.js";
import multer from "multer";

const app = express();
app.use(express.json());
dotenv.config();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Files will be stored in the 'uploads' directory
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname); // Unique filename
  },
});
// const upload = multer({ storage: storage });

connectDB();

app.get("/", (req, res) => {
  res.json({ nam: "rabidra" });
});

const upload = multer({ storage: storage }).array("files", 10); // 'files' matches the frontend field name, 10 is max files

// Route to handle multiple file uploads
app.post("/api/upload-multiple", (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded." });
    }
    res
      .status(200)
      .json({ message: "Files uploaded successfully!", files: req.files });
  });
});

// app.post("/upload", upload.array("myFile"), (req, res) => {
//   if (req.file) {
//     console.log("File uploaded:", req.file);
//     res.status(200).send("File uploaded successfully!");
//   } else {
//     res.status(400).send("No file uploaded.");
//   }
// });

app.listen(process.env.PORT, () => {
  console.log("Server started on ");
  console.log(`http://localhost:${process.env.PORT}`);
});
