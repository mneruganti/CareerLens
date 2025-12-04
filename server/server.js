const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: __dirname + '/.env' });

console.log('✅ Starting server...');

const app = express();

console.log('✅ Express app created');

app.use(cors());
app.use(express.json());

console.log('✅ Middleware added');

try {
    const jobRoutes = require('./routes/jobRoutesTest');
    console.log('✅ Job routes loaded');
    app.use('/api/jobs', jobRoutes);
    console.log('✅ Job routes mounted');
} catch (error) {
    console.error('❌ Error loading routes:', error);
    process.exit(1);
}

const PORT = process.env.PORT || 5000;

console.log('✅ About to start listening...');

const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api/jobs/search`);
    console.log('✅ Server is ready and listening for requests');
});

server.on('error', (error) => {
    console.error('❌ Server error:', error);
});

console.log('✅ Listen command executed');

// Keep the process alive
setInterval(() => {
    console.log('⏰ Server heartbeat - still running...');
}, 30000);