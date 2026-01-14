const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();

/* Middleware */
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

/* Routes */
app.use('/api/auth', require('../routes/auth'));
app.use('/api/gigs', require('../routes/gigs'));
app.use('/api/bids', require('../routes/bids'));
app.use('/api/bids', require('../routes/hiring'));

/* DB */
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(console.error);

module.exports = app;
