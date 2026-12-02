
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

// Create page
router.get('/create',
    hikingtrail_controller.hikingtrail_create_Page);

// Update page - PROTECTED
router.get('/update', secured,
    hikingtrail_controller.hikingtrail_update_Page);

// Delete page
router.get('/delete',
    hikingtrail_controller.hikingtrail_delete_Page);

// Detail page
router.get('/:id',
    hikingtrail_controller.hikingtrail_item_Page);

// Detail page with mode
router.get('/:id/:mode', (req, res, next) => {
    if (req.params.mode === 'update') {
        return secured(req, res, next);
    }

    next();
}, hikingtrail_controller.hikingtrail_item_Page);

module.exports = router;
