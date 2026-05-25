// config/db.js
// This file connects our backend to the MySQL database
// We use a "pool" which reuses connections for better performance

const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool (handles multiple requests at once)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,  // max 10 connections at a time
});

// Convert pool to use Promises so we can use async/await
const db = pool.promise();

module.exports = db;
