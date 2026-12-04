const {Router} = require('express');
const {handleSignup, handleSignin, handleLogout} = require('../controllers/user');

const router = Router();

router.post('/signup', handleSignup);
router.post('/signin', handleSignin);
router.get('/logout', handleLogout);

module.exports = router;

