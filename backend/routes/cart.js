const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get user's cart
router.get('/:userId', (req, res) => {
     const { userId } = req.params;
     const qry = `
          SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.image 
          FROM cart c 
          JOIN products p ON c.product_id = p.id 
          WHERE c.user_id = ?
     `;

     db.query(qry, [userId], (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          return res.status(200).json(result);
     });
});

// Add item to cart
router.post('/add', (req, res) => {
     const { user_id, product_id, quantity } = req.body;

     // Check if item already exists in cart
     const checkQry = "SELECT * FROM cart WHERE user_id = ? AND product_id = ?";
     db.query(checkQry, [user_id, product_id], (err, result) => {
          if (err) return res.status(500).json({ error: err.message });

          if (result.length > 0) {
               // Update quantity
               const newQty = result[0].quantity + 1;
               const updateQry = "UPDATE cart SET quantity = ? WHERE id = ?";
               db.query(updateQry, [newQty, result[0].id], (err) => {
                    if (err) return res.status(400).json({ message: "Failed to update cart" });
                    return res.status(200).json({ message: "Cart updated" });
               });
          } else {
               // Insert new item
               const insertQry = "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)";
               db.query(insertQry, [user_id, product_id, 1], (err) => {
                    if (err) return res.status(400).json({ message: "Failed to add to cart" });
                    return res.status(200).json({ message: "Added to cart" });
               });
          }
     });
});

// Update cart item quantity
router.put('/update/:id', (req, res) => {
     const { id } = req.params;
     const { quantity } = req.body;

     const qry = "UPDATE cart SET quantity = ? WHERE id = ?";
     db.query(qry, [quantity, id], (err) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ message: "Quantity updated" });
     });
});

// Remove item from cart
router.delete('/remove/:id', (req, res) => {
     const { id } = req.params;
     const qry = "DELETE FROM cart WHERE id = ?";

     db.query(qry, [id], (err) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ message: "Item removed" });
     });
});

// Clear entire cart
router.delete('/clear/:userId', (req, res) => {
     const { userId } = req.params;
     const qry = "DELETE FROM cart WHERE user_id = ?";

     db.query(qry, [userId], (err) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ message: "Cart cleared" });
     });
});

module.exports = router;
