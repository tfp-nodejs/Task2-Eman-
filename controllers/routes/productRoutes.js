const express = require('express');
const router = express.Router();

const {
  validateProductId,
  getAllProducts,
  getProductById
} = require('../controllers/productController');

// GET /products & GET /products?category=electronics
router.get('/', getAllProducts);

// GET /products/:id
router.get('/:id', validateProductId, getProductById);

module.exports = router;
