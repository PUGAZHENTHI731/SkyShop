const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get admin dashboard statistics
router.get('/', (req, res) => {
     const qryUsers = "SELECT COUNT(*) as count FROM users";
     const qryProducts = "SELECT COUNT(*) as count FROM products";
     const qryRevenue = "SELECT SUM(price * stock) as total FROM products";
     const qryAds = "SELECT COUNT(*) as count FROM ads";

     db.query(qryUsers, (err, usersRes) => {
          if (err) return res.status(500).json({ error: err.message });

          db.query(qryProducts, (err, productsRes) => {
               if (err) return res.status(500).json({ error: err.message });

               db.query(qryRevenue, (err, revRes) => {
                    if (err) return res.status(500).json({ error: err.message });

                    db.query(qryAds, (err, adsRes) => {
                         if (err) return res.status(500).json({ error: err.message });

                         res.json({
                              users: usersRes[0].count,
                              products: productsRes[0].count,
                              revenue: revRes[0].total || 0,
                              activeAds: adsRes ? adsRes[0].count : 0
                         });
                    });
               });
          });
     });
});

module.exports = router;
