// routes/techersRoutes.js
const express = require('express');
const router = express.Router();
const transportController = require('../controllers/transportController');

router.post('/create', transportController.createtechers);
router.get('/getAll', transportController.getAlltechers);
router.get('/get/:id', transportController.gettechersById);
router.put('/update/:id', transportController.updatetechers);
router.delete('/delete/:id', transportController.deletetechers);

module.exports = router;