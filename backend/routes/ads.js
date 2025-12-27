const express = require('express');
const router = express.Router();
const db = require('../config/db');
const upload = require('../middleware/upload');

// Get all ads
router.get('/', (req, res) => {
     db.query("SELECT * FROM ads ORDER BY created_at DESC", (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json(result);
     });
});

// Create new ad (Admin)
router.post('/', upload.single("image"), (req, res) => {
     const { title, link, position } = req.body;
     const image = req.file ? req.file.filename : null;

     if (!image) return res.status(400).json({ message: "Image required" });

     const qry = "INSERT INTO ads (title, link, position, image) VALUES (?, ?, ?, ?)";
     db.query(qry, [title, link, position || 'home_banner', image], (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          res.status(200).json({ message: "Ad created successfully" });
     });
});

// Delete ad (Admin)
router.delete('/:id', (req, res) => {
     const { id } = req.params;
     db.query("DELETE FROM ads WHERE id = ?", [id], (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          res.status(200).json({ message: "Ad deleted successfully" });
     });
});

module.exports = router;
