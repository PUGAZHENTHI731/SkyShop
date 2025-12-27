const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Submit support message
router.post('/:id', (req, res) => {
     const { id } = req.params;
     const { body, subject } = req.body;

     const qry = "INSERT INTO support_messages (user_id, message, subject) VALUES (?, ?, ?)";
     db.query(qry, [id, body, subject], (err) => {
          if (err) return res.status(400).json({ message: "Message not sent", error: err.message });
          return res.status(200).json({ message: "Message sent successfully" });
     });
});

module.exports = router;
