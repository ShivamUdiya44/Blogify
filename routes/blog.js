const {Router} = require('express');
const {handleAddNewBlog, handleReadBlog} = require('../controllers/blog');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads`))
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`
    cb(null,fileName);
  }
})

const upload = multer({ storage: storage })

const router = Router();

router.post('/add-new', upload.single('coverImage'), handleAddNewBlog);
router.get('/:id', handleReadBlog);

module.exports = router;