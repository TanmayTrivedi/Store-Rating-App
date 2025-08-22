const router = require('express').Router();
const { createStore, listStores, getStore } = require('../controllers/storeController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/', protect, authorizeRoles('Store Owner','System Administrator'), createStore);
router.get('/', listStores);
router.get('/:id', getStore);

module.exports = router;
