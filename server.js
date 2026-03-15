const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const path = require('path');
const cors = require('cors');

const detectRoutes = require('./routes/detectionRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// API Routes
app.use('/', detectRoutes);

// Page Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/dashboard', (req, res) => {
    res.render('dashboard');
});

// Socket.io for Real-time Dashboard Updates
io.on('connection', (socket) => {
    console.log('New client connected: ' + socket.id);

    // Receive detection events from the driver client
    socket.on('driver_status_update', (data) => {
        // Broadcast the update to all connected dashboard clients
        io.emit('dashboard_update', data);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected: ' + socket.id);
    });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log(`Driver Drowsiness System server running at http://localhost:${PORT}`);
});