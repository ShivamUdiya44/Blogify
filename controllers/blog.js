const Blog = require('../models/blog');
const Comment = require('../models/comments');
const {handleReadComments} = require('./comments');


async function handleAddNewBlog(req,res){
    const {title, body}= req.body;
    const blog = await Blog.create({
        title,
        body,
        createdBy: req.user._id,
        coverImageURL: `/uploads/${req.file.filename}`,
    })
    res.redirect(`/blog/${blog._id}`);
}

async function handleReadBlog(req,res){
    const blog = await Blog.findById(req.params.id).populate("createdBy");
    const comments = await Comment.find({blogId: req.params.id}).populate("createdBy");
    
    return res.render("blog", {
        user: req.user,
        blog,
        comments,
    })
}

module.exports = {
    handleAddNewBlog,
    handleReadBlog,
}