const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const productRoutes = require('./routes/productRoutes');

app.use(express.json());

// Middleware: Log HTTP method and URL
const requestLogger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
};

app.use(requestLogger);

// Routes
app.use('/products', productRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
