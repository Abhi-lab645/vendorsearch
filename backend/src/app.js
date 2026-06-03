const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const vendorRoutes = require('./routes/vendor.routes');
const institutionRoutes = require('./routes/institution.routes');
const enquiryRoutes = require('./routes/enquiry.routes');

const app = express();

connectDB();

app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/institutions', institutionRoutes);
app.use('/api/enquiries', enquiryRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/', (req, res) => res.json({ message: 'MessConnect API is running successfully' }));

module.exports = app;
