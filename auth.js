const router=require("express").Router();
const bcrypt=require("bcryptjs");
const User=require("../models/User");
router.post("/register",async(req,res)=>{
 try{
  const {name,email,password}=req.body;
  if(!name||!email||!password||password.length<6)return res.status(400).json({message:"Complete all fields. Password needs 6 characters."});
  if(await User.findOne({email}))return res.status(409).json({message:"Email already registered."});
  const user=await User.create({name,email,password:await bcrypt.hash(password,10)});
  req.session.userId=user._id;req.session.name=user.name;req.session.role=user.role;
  res.status(201).json({message:"Registered.",user:{name:user.name,role:user.role}});
 }catch(e){res.status(500).json({message:"Registration failed."});}
});
router.post("/login",async(req,res)=>{
 try{
  const user=await User.findOne({email:req.body.email});
  if(!user||!(await bcrypt.compare(req.body.password||"",user.password)))return res.status(401).json({message:"Invalid email or password."});
  req.session.userId=user._id;req.session.name=user.name;req.session.role=user.role;
  res.json({message:"Logged in.",user:{name:user.name,role:user.role}});
 }catch(e){res.status(500).json({message:"Login failed."});}
});
router.post("/logout",(req,res)=>req.session.destroy(()=>res.json({message:"Logged out."})));
router.get("/me",(req,res)=>res.json({user:req.session.userId?{id:req.session.userId,name:req.session.name,role:req.session.role}:null}));
module.exports=router;
