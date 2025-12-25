const express = require('express');
const cors = require('cors');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// TEST API (for message)
app.get('/api/message', (req, res) => {
    res.json({
        message: "Backend Node.js is Working"
    });
});

// LOGIN API
app.post('/api/login', (req, res) => {
    const { username } = req.body;

    res.json({
        status: 'Success',
        user: username
    });
});

// start server
app.listen(3000, () => {
    console.log("Node server running at http://localhost:3000");
});
