import express from 'express';
// --- RESOLUTION: Change import to correctly handle CommonJS module ---
import bodyParser from 'body-parser'; 
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Allows your React app to connect
// --- RESOLUTION: Use bodyParser.json() instead of json() ---
app.use(bodyParser.json()); 

// --- Simple Mock User Data (No Database needed for MVP) ---
const MOCK_USER = {
    email: 'test@example.com',
    password: 'password123',
    username: 'TestUser',
    token: 'fake-jwt-token-for-auth',
};
// -----------------------------------------------------------


// API Route for Login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    // 1. Input Validation
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    // 2. Mock Authentication Check
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
        // Success: Return a token (simulated JWT) and user info
        return res.status(200).json({
            message: 'Login successful!',
            token: MOCK_USER.token,
            user: { username: MOCK_USER.username, email: MOCK_USER.email }
        });
    } else {
        // Failure
        return res.status(401).json({ message: 'Invalid credentials.' });
    }
});


// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Backend Server running on http://localhost:${PORT}`);
});