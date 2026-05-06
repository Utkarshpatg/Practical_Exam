const express = require('express');
const session = require('express-session');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: false
}));

const protect = (req, res, next) => {
    if (req.session.user) next();
    else res.send('Please login first');
};

app.post('/login', (req, res) => {
    if (req.body.username === 'admin' && req.body.password === '1234') {
        req.session.user = req.body.username;
        res.send('Login Successful');
    } else {
        res.send('Invalid Credentials');
    }
});

app.get('/dashboard', protect, (req, res) => {
    res.send('Welcome to Dashboard');
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.send('Logged out successfully');
});

app.listen(3000);
