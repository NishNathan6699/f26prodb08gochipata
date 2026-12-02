
const express = require('express');
const router = express.Router();
const hikingtrail_controller = require('../controllers/hikingtrail');

// Check if the user is logged in
const secured = (req, res, next) => {
    if (req.user) {
        return next();
    }

    res.redirect('/login');
};

// Home: list all trails
router.get('/',
    hikingtrail_controller.hikingtrail_view_all_Page);

// BONUS 2: Protect Create page
router.get('/create', secured,
    hikingtrail_controller.hikingtrail_create_Page);

// Protect Update page
router.get('/update', secured,
    hikingtrail_controller.hikingtrail_update_Page);

// BONUS 2: Protect Delete page
router.get('/delete', secured,
    hikingtrail_controller.hikingtrail_delete_Page);

// Detail page
router.get('/:id',
    hikingtrail_controller.hikingtrail_item_Page);

// Protect Update and Delete modes
router.get('/:id/:mode', (req, res, next) => {
    if (req.params.mode === 'update' ||
        req.params.mode === 'delete') {
        return secured(req, res, next);
    }

    next();
}, hikingtrail_controller.hikingtrail_item_Page);

module.exports = router;
