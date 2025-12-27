const express = require('express');
const router = express.Router();
const db = require('../config/db');
const upload = require('../middleware/upload');

// User signup
router.post('/signup', upload.single("image"), (req, res) => {
     const { name, email, password } = req.body;
     const profile_image = req.file ? req.file.filename : null;

     const qry = "INSERT INTO users (name, email, password, profile_image) VALUES (?, ?, ?, ?)";
     db.query(qry, [name, email, password, profile_image], (err, result) => {
          if (err) return res.status(400).json({ message: "Signup failed", error: err.message });
          return res.status(200).json({ message: "Signup successfully", userId: result.insertId });
     });
});

// User login
router.post('/login', (req, res) => {
     const { email, password } = req.body;
     const qry = "SELECT * FROM users WHERE email=? AND password=?";

     db.query(qry, [email, password], (err, result) => {
          if (err) return res.status(500).json({ message: "Login error", error: err.message });

          if (result.length > 0) {
               return res.status(200).json({ message: result[0], isLogin: true });
          } else {
               return res.status(401).json({ message: "Invalid credentials" });
          }
     });
});

// Update user profile
router.put('/profile/edit/:id', upload.single("avatar"), (req, res) => {
     const { id } = req.params;
     const { name } = req.body;

     let qry = "UPDATE users SET name=? WHERE id=?";
     let params = [name, id];

     if (req.file) {
          const profile_image = req.file.filename;
          qry = "UPDATE users SET name=?, profile_image=? WHERE id=?";
          params = [name, profile_image, id];
     }

     db.query(qry, params, (err) => {
          if (err) return res.status(400).json({ message: "Profile not updated", error: err.message });
          return res.status(200).json({ message: "Profile updated successfully" });
     });
});

module.exports = router;
