const User = require('../models/user');

async function handleSignin(req,res){
    const {email,password} = req.body;
    try{
        const token = await User.matchPasswordandGenerateToken(email,password);
    
    return res.cookie('token',token).redirect('/');
    }
    catch(err){
        return res.render('signin',{error: "Incorrect email or password"});
    }
    
}
async function handleSignup(req,res){
    const {fullName,email,password} = req.body;
    await User.create({
        fullName,
        email,
        password,
    })
    return res.redirect('/');
}

async function handleLogout(req,res){
    res.clearCookie('token').redirect('/');
}

module.exports = {
    handleSignup,
    handleSignin,
    handleLogout
}