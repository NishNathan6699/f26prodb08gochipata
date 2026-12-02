
const express = require('express');
const router = express.Router();

const api_controller = require('../controllers/api');
const hikingtrail_controller = require('../controllers/hikingtrail');

// Check if user is logged in
const secured = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }

    return res.status(401).json({
        error: 'Authentication required. Please login.'
    });
};

// Public API routes
router.get('/',
    api_controller.api);

router.get('/hikingtrails',
    hikingtrail_controller.hikingtrail_list);

router.get('/hikingtrails/:id',
    hikingtrail_controller.hikingtrail_detail);

// Protected Create API
router.post('/hikingtrails', secured,
    hikingtrail_controller.hikingtrail_create_post);

// Protected Update API
router.put('/hikingtrails/:id', secured,
    hikingtrail_controller.hikingtrail_update_put);

// Protected Delete API
router.delete('/hikingtrails/:id', secured,
    hikingtrail_controller.hikingtrail_delete);

module.exports = router;
