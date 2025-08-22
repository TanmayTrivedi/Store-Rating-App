const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./config/initDb');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Store Rating API is running!');
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/stores', require('./routes/storeRoutes'));
app.use('/api/ratings', require('./routes/ratingRoutes'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const response = { message: err.message || 'Server Error' };
  if (process.env.NODE_ENV !== 'production') {
    response.code = err.code;
    response.detail = err.detail;
    response.stack = err.stack;
  }
  console.error('API Error:', response);
  res.status(status).json(response);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
