const mysql = require('mysql');

const db = mysql.createConnection({
     host: process.env.DB_HOST || "localhost",
     user: process.env.DB_USER || "root",
     password: process.env.DB_PASSWORD || "",
     database: process.env.DB_NAME || "ecommerce_db"
});

db.connect(err => {
     if (err) {
          console.error("Database connection error:", err);
          process.exit(1);
     } else {
          console.log("✓ Database connected successfully");
     }
});

module.exports = db;
