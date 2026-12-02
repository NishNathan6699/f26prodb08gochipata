
var express = require('express');
var passport = require('passport');
var Account = require('../models/account');

var router = express.Router();

// Home page
router.get('/', function(req, res) {
    res.render('index', {
        title: 'Hiking Trails App',
        user: req.user
    });
});

// Register page
router.get('/register', function(req, res) {
    res.render('register', {
        title: 'Register'
    });
});

// Register new user
router.post('/register', async function(req, res) {
    try {
        const newAccount = new Account({
            username: req.body.username
        });

        await Account.register(newAccount, req.body.password);

        res.redirect('/login');

    } catch (err) {
        res.status(400).render('register', {
            title: 'Register',
            message: err.message
        });
    }
});

// Login page
router.get('/login', function(req, res) {
    res.render('login', {
        title: 'Login'
    });
});

// Login authentication
router.post('/login',
    passport.authenticate('local', {
        failureRedirect: '/login'
    }),
    function(req, res) {
        res.redirect('/');
    }
);

// Logout
router.get('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        res.redirect('/');
    });
});

// Ping
router.get('/ping', function(req, res) {
    res.status(200).send('pong!');
});

module.exports = router;
