const express = require('express');
const dotenv = require('dotenv');
const offrampsRoute = require('./routes/offramps');
const rateRoute = require('./routes/rate');
const statusRoute = require('./routes/status');
const notificationsRoute = require('./routes/notifications');
const errorHandler = require('./middlewares/errorHandler');

dotenv.config();
const app = express();

app.use(express.json());

// Routes
app.use('/api/offramp', offrampsRoute);
app.use('/api/rate', rateRoute);
app.use('/api/status', statusRoute);
app.use('/api/notifications', notificationsRoute);

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
