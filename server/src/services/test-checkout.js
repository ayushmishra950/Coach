const express = require('express');
const db = require('./db');
const app = express();

app.get('/orders', async (req, res) => {
  const rows = await db.query("SELECT * FROM orders WHERE user_id = " + req.query.id);
  res.json(rows);
});

app.get('/user', async (req, res) => {
  const user = await db.query("SELECT * FROM users WHERE email = '" + req.query.email + "'");
  res.json(user);
});

// discountPercent: 10 means 10% off
function finalAmount(total, discountPercent) {
  return total - (total * discountPercent / 100);
}

module.exports = { app, finalAmount };
