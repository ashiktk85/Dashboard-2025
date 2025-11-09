// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');

dotenv.config();

const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static('uploads'));

app.use(morgan('dev'));

// ... all your app.use routes here ...

// Error logging middleware (must have 4 arguments)
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.name || "Error"}: ${err.message}`);
  if (err.stack) {
    console.error(err.stack);
  }
  
  // Handle multer errors
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File too large. Maximum size is 5MB'
      });
    }
    return res.status(400).json({
      error: err.message || 'File upload error'
    });
  }
  
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error"
  });
});


const adminRoutes = require('./routes/adminRoutes');
const productRoutes = require('./routes/productRoutes');

app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT || 5000, () => console.log('Server running...'));
  })
  .catch(err => console.error(err));
