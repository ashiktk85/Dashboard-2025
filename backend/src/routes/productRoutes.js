// routes/productRoutes.js
const express = require('express');
const productController = require('../controllers/productController');
const upload = require('../config/upload');
const router = express.Router();

router.get('/', productController.getProducts);
router.post('/', upload.single('image'), productController.addProduct);
router.put('/:id', upload.single('image'), productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
