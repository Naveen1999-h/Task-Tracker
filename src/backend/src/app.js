cat << 'EOF' > src/app.js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dbSetup = require('./config/db');
const tasksRoutes = require('./routes/tasks');
const insightsRoutes = require('./routes/insights');
const errorHandler = require('./middleware/errorHandler');

const app = express();
dbSetup();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/tasks', tasksRoutes);
app.use('/insights', insightsRoutes);
app.get('/', (req, res) => res.json({ message: 'Task Tracker API 🚀' }));
app.use(errorHandler);

module.exports = app;
EOF