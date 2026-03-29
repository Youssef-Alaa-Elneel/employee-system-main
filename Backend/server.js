const express = require('express');
const http = require('http'); 
const { Server } = require('socket.io'); 
const cors = require('cors'); 
const helmet = require('helmet'); 
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app); // عمل سيرفر يدعم الSocket
const io = new Server(server, { cors: { origin: "*" } }); // تشغيل ال Socket

// Middleware 
app.use(helmet()); 
app.use(cors());
app.use(express.json());


app.set('io', io);

// Routes
app.use('/api/departments', require('./routes/departmentRoutes'));
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/auth', require('./routes/authRoutes')); 

// Global Error Handler
app.use(require('./middlewares/errorMiddleware'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
