const {Router} = require('express');

const router = Router();

router.get('/signup', async(req,res)=> {
    return res.render('signup');
})
router.get('/signin', async(req,res)=> {
    return res.render('signin');
})
router.get('/add-new', async(req,res)=> {
    return res.render('addBlog', {
        user: req.user
    })
})

module.exports = router;