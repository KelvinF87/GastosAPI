// Configuro las variables de entorno, conecto a MongoDB y arranco el servidor Express
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Rutas
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const typeRoutes = require('./routes/types');
const recordRoutes = require('./routes/records');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/types', typeRoutes);
app.use('/api/records', recordRoutes);

app.get('/', (req, res) => {
  res.send('🚀 Income & Expense API is running');
});

app.listen(port, () => {
  console.log(`🌐 Server listening on http://localhost:${port}`);
});
