// controllers/productController.js
const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
};

exports.addProduct = async (req, res) => {
  try {
    const { name, price, stock, code } = req.body;
    
    // Validation
    if (!name || !price || stock === undefined || !code) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Calculate inStock based on stock
    const inStock = stock > 0;

    // Handle image - use file path if uploaded, otherwise use image URL from body
    let image = '';
    if (req.file) {
      // Return the file path relative to public directory or full URL
      image = `/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      image = req.body.image; // URL or base64
    }

    const newProduct = new Product({
      name,
      price: parseFloat(price),
      stock: parseInt(stock),
      code,
      inStock,
      image
    });

    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error adding product:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Product code already exists' });
    }
    res.status(500).json({ message: 'Error adding product', error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, price, stock, code, image } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (price !== undefined) updateData.price = parseFloat(price);
    if (stock !== undefined) {
      updateData.stock = parseInt(stock);
      updateData.inStock = stock > 0;
    }
    if (code) updateData.code = code;
    
    // Handle image - prioritize uploaded file, then body image, keep existing if neither provided
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    } else if (image !== undefined) {
      updateData.image = image;
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Product code already exists' });
    }
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully', product });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
};
