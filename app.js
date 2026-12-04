require('dotenv').config();

const express = require('express');
const path = require('path');
const Blog = require('./models/blog');


const userRoute = require('./routes/user');
const staticRoute = require('./routes/staticRouter');
const blogRoute = require('./routes/blog');
const commentRoute = require('./routes/comments');

const cookieParser = require('cookie-parser');
const {checkForAuthenticationCookie} = require('./middlewares/authentication');


const {connectMongoDB} = require('./connections');

const app = express();
const PORT = process.env.PORT || 8000;

connectMongoDB(process.env.MONGO_URL)
.then(()=> console.log("Mongo connected"))

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views') )

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie('token'));
app.use(express.static(path.resolve('./public')));

app.get('/', async (req,res)=> {
    const allBlogs = await Blog.find({})
    res.render('home',{
        user: req.user,
        blogs: allBlogs,
    });
})

app.use('/user', userRoute);
app.use('/blog', blogRoute);
app.use('/', staticRoute);
app.use('/blog', commentRoute);

app.listen(PORT, ()=> {
    console.log("Server Started at PORT : ", PORT);
})

