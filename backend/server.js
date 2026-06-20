const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;
const serverId = process.env.SERVER_ID || 'Unknown Server';

let activeRequests = 0;
let totalRequests = 0;
let currentDelay = 0;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    if (!req.path.includes('/status')) {
        console.log(`[${serverId}] Menerima request ke ${req.path}`);
    }
    next();
});

// Endpoint untuk Load Balancer
app.get('/request', (req, res) => {
    const reqId = req.query.id || Math.floor(Math.random() * 1000);
    
    activeRequests++;
    
    setTimeout(() => {
        activeRequests--;
        totalRequests++;
        console.log(`[${serverId}] Selesai memproses request ID: ${reqId}`);
        res.json({
            server: serverId,
            request_id: reqId,
            status: 'success',
            delay_simulated: currentDelay
        });
    }, currentDelay);
});

// Endpoint status untuk UI polling
app.get('/status', (req, res) => {
    res.json({
        serverId,
        activeRequests,
        totalRequests,
        currentDelay
    });
});

// Endpoint konfigurasi untuk UI slider
app.post('/config/delay', (req, res) => {
    if (req.body && req.body.delay !== undefined) {
        currentDelay = parseInt(req.body.delay);
        console.log(`[${serverId}] Delay diperbarui menjadi ${currentDelay}ms`);
        res.json({ status: 'success', currentDelay });
    } else {
        res.status(400).json({ error: 'delay parameter missing' });
    }
});

app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.listen(port, () => {
    console.log(`[${serverId}] Berjalan di port ${port}`);
});
