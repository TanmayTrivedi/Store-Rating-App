const router = require('express').Router();
const { getProfile, listUsers } = require('../controllers/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/me', protect, getProfile);
router.get('/', protect, authorizeRoles('System Administrator'), listUsers);

module.exports = router;
