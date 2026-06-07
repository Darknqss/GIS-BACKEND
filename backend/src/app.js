const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const typeRoutes = require('./routes/typeRoutes');
const objectRoutes = require('./routes/objectRoutes');
const photoRoutes = require('./routes/photoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/types', typeRoutes);
app.use('/api/objects', objectRoutes);
app.use('/api', photoRoutes); // handles /api/objects/:objectId/photos and /api/photos/:id

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Beauty GIS API' });
});

app.use(errorHandler);

module.exports = app;
