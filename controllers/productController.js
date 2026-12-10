// 1. Products Data (5 products)
const products = [
  { id: 1, name: 'Wireless Mouse', price: 29.99, category: 'electronics' },
  { id: 2, name: 'Mechanical Keyboard', price: 89.99, category: 'electronics' },
  { id: 3, name: 'Running Shoes', price: 110.0, category: 'footwear' },
  { id: 4, name: 'Ceramic Coffee Mug', price: 14.5, category: 'kitchen' },
  { id: 5, name: 'Stainless Steel Water Bottle', price: 24.0, category: 'kitchen' }
];

// Middleware: Validate that :id is a positive integer
const validateProductId = (req, res, next) => {
  const { id } = req.params;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({
      error: 'Invalid product ID. ID must be a positive integer.'
    });
  }

  req.productId = Number(id);
  next();
};

// GET /products & GET /products?category=electronics
const getAllProducts = (req, res) => {
  const { category } = req.query;

  if (category) {
    const normalizedCategory = String(category).trim().toLowerCase();
    const filtered = products.filter(
      (product) => product.category.toLowerCase() === normalizedCategory
    );
    return res.status(200).json(filtered);
  }

  return res.status(200).json(products);
};

// GET /products/:id
const getProductById = (req, res) => {
  const product = products.find((item) => item.id === req.productId);

  if (!product) {
    return res.status(404).json({
      error: `Product with ID ${req.productId} not found.`
    });
  }

  return res.status(200).json(product);
};

module.exports = {
  validateProductId,
  getAllProducts,
  getProductById
};
