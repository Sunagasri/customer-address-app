const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('combined'));
app.use(express.json());

// Import routes
const customerRoutes = require('./routes/customers');
const addressRoutes = require('./routes/addresses');

// Use routes
app.use('/api/customers', customerRoutes);
app.use('/api/addresses', addressRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Customer Address API is working!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});