const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(express.static("public"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage: storage
});

app.post(
  "/upload",
  upload.single("image"),
  (req, res) => {

    if (!req.file) {
      return res.json({
        success: false
      });
    }

    res.json({
      success: true,
      fileUrl:
        "/uploads/" +
        req.file.filename
    });

  }
);

app.listen(3000, () => {
  console.log(
    "running http://localhost:3000"
  );
});
