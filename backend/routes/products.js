const express = require('express');
const router = express.Router();
const db = require('../config/db');
const upload = require('../middleware/upload');

// Get all products
router.get('/', (req, res) => {
     const qry = "SELECT * FROM products";
     db.query(qry, (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          return res.status(200).json({ products: result });
     });
});

// Get single product
router.get('/:id', (req, res) => {
     const { id } = req.params;
     const qry = "SELECT * FROM products WHERE id = ?";
     db.query(qry, [id], (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          if (result.length === 0) return res.status(404).json({ message: "Product not found" });
          return res.status(200).json(result[0]);
     });
});

// Add new product (Admin)
router.post('/add-product', upload.single("product"), (req, res) => {
     const { name, price, stock } = req.body;
     const image = req.file ? req.file.filename : null;

     const qry = "INSERT INTO products (name, price, image, stock) VALUES (?, ?, ?, ?)";
     db.query(qry, [name, price, image, stock], (err) => {
          if (err) return res.status(400).json({ message: "Product not added", error: err.message });
          return res.status(200).json({ message: "Product added successfully" });
     });
});

// Update product (Admin)
router.put('/update-product/:id', upload.single("product"), (req, res) => {
     const { id } = req.params;
     const { name, price, stock } = req.body;

     let qry = "UPDATE products SET name=?, price=?, stock=? WHERE id=?";
     let params = [name, price, stock, id];

     if (req.file) {
          const image = req.file.filename;
          qry = "UPDATE products SET name=?, price=?, image=?, stock=? WHERE id=?";
          params = [name, price, image, stock, id];
     }

     db.query(qry, params, (err) => {
          if (err) return res.status(400).json({ message: "Product not updated", error: err.message });
          return res.status(200).json({ message: "Product updated successfully" });
     });
});

// Delete product (Admin)
router.delete('/delete-product/:id', (req, res) => {
     const { id } = req.params;

     // First delete from cart (foreign key constraint)
     const childQry = "DELETE FROM cart WHERE product_id=?";
     db.query(childQry, [id], (err) => {
          if (err) console.error("Error deleting cart items:", err);
     });

     // Then delete product
     const parentQry = "DELETE FROM products WHERE id=?";
     db.query(parentQry, [id], (err) => {
          if (err) return res.status(400).json({ message: "Product not deleted", error: err.message });
          return res.status(200).json({ message: "Product deleted successfully" });
     });
});

module.exports = router;
