import express from 'express';
import cookieParser from 'cookie-parser';
import {userModel} from "./Models/user.js";
import {postModel} from "./Models/post.js";
import bcrypt, { hash } from "bcrypt";
import jwt from "jsonwebtoken";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(cookieParser());
app.get("/",(req,res)=>{
  res.render("home");
});
app.get("/register",(req,res)=>{
  res.render("register");
});
app.post("/register",async(req,res)=>{
  let {username,name,age,password,email} =req.body;
  let user= await userModel.findOne({email});
  if(user) return res.status(500).send("Error")
    bcrypt.genSalt(10,(err,salt)=>{
  bcrypt.hash(password,salt,async(err,hash)=>{
    let user =await userModel.create({
      username,
      name,
      age,
      email,
      password:hash
    })
    let token =jwt.sign({email,userid:user._id},process.env.JWT_SECRET);
    res.cookie("token",token);
    res.redirect("/profile");
  })
  })
})
app.get("/login",(req,res)=>{
  res.render("login")
})
app.get("/profile",isLoggedIn,async(req,res)=>{
  let user = await userModel.findOne({email:req.user.email}).populate("posts");
  res.render("profile",{user})
})
app.get("/edit/:id",isLoggedIn,async(req,res)=>{
  let post = await postModel.findOne({_id:req.params.id}).populate("user");
  res.render("edit",{post})
})
app.get("/delete/:id",isLoggedIn,async(req,res)=>{
  let post = await postModel.findOne({_id:req.params.id}).populate("user");
  await post.deleteOne(); // or post.remove() in older versions
    
  res.redirect("/profile");
})
app.post("/update/:id",isLoggedIn,async(req,res)=>{
  let post = await postModel.findOneAndUpdate({_id:req.params.id},{content:req.body.content});
  res.redirect("/profile")
})
app.get("/Like/:id",isLoggedIn,async(req,res)=>{
  let post = await postModel.findOne({_id:req.params.id}).populate("user");
  if(post.likes.indexOf(req.user.userid)=== -1){
    post.likes.push(req.user.userid);  // ✅ Fixed variable names
  }
  else{
    post.likes.splice(post.likes.indexOf(req.user.userid),1);
  }
  await post.save();  // ✅ Fixed variable name
  res.redirect("/blogs")
})
app.get("/logout",(req,res)=>{
  res.cookie("token","")
  res.redirect("/login")
})
app.get("/blogs",isLoggedIn,async(req,res)=>{
  let posts = await postModel.find().populate("user");
  let user = await userModel.find();
  res.render("blogs",{posts,user});
});
app.post("/login",async(req,res)=>{
  let {password,email} =req.body;
  let user= await userModel.findOne({email});
  if(!user) return res.status(500).send("somethinng went wrong")

    bcrypt.compare(password,user.password,(err,result)=>{
      if(result){
        let token =jwt.sign({email,userid:user._id},process.env.JWT_SECRET);
        res.cookie("token",token);
        res.status(200).redirect("/profile");
      }
        else res.redirect("/login");
    })
  });
  app.post("/post",isLoggedIn,async(req,res)=>{
    let user = await userModel.findOne({email:req.user.email});

    let {content}=req.body;

    let post=await postModel.create({
      user:user._id,
      content
    });

    user.posts.push(post._id);
    await user.save();
    res.redirect('/profile')
  })
  function isLoggedIn(req,res,next){
    if(req.cookies.token === "" || !req.cookies.token) {
      return res.redirect("/login");  // ✅ RETURN stops the function
    }
    try {
      let data = jwt.verify(req.cookies.token,process.env.JWT_SECRET);
      req.user = data;
      next();  // ✅ Only runs if user is logged in
    } catch(err) {
      return res.redirect("/login");
    }
  }
  app.get("/cleanup", async (req, res) => {
    try {
      const users = await userModel.find();
      
      for (let user of users) {
        // Check each post ID and remove if post doesn't exist
        const validPosts = [];
        for (let postId of user.posts) {
          const postExists = await postModel.findById(postId);
          if (postExists) {
            validPosts.push(postId);
          }
        }
        user.posts = validPosts;
        await user.save();
      }
      
      res.send("Cleanup done!");
    } catch (err) {
      res.send("Error: " + err.message);
    }
  });
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});