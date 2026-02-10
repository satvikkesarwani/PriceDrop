const express = require('express');
const router = express.Router();
const trackerController = require('../controllers/trackerController');

router.post('/track', trackerController.trackProduct);
router.post('/preview', trackerController.getProductPreview);
router.get('/status', trackerController.getStatus);
router.post('/check-now', trackerController.checkNow);
router.delete('/stop', trackerController.stopTracking);

module.exports = router;
