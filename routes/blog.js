const {Router} = require('express');
const {handleAddNewBlog, handleReadBlog} = require('../controllers/blog');
const multer = require('multer');
const path = require('path');

const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'youtube-blog',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    }
});

const upload = multer({ storage: storage })

const router = Router();

router.post('/add-new', upload.single('coverImage'), handleAddNewBlog);
router.get('/:id', handleReadBlog);

module.exports = router;