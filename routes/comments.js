const {Router} = require('express');
const path = require('path');

const {handleComments} = require('../controllers/comments');
const router = Router();

router.post('/comment/:blogId', handleComments);


module.exports = router;