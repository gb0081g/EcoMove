require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const app     = express();

app.use(express.json());
app.use(cors());

const port = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send('API rodando 🚀');
});

const userRoutes = require('./routes/routesUsers');
app.use('/api', userRoutes);

const activitiesRoutes = require('./routes/routesActivities');
app.use('/api', activitiesRoutes);

const commentsRoutes = require('./routes/routesComments');
app.use('/api', commentsRoutes);

module.exports = app;