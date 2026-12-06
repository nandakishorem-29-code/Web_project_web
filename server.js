require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const path = require("path");
const fs = require("fs");
const User = require("./models/User");
const Item = require("./models/Item");
const Claim = require("./models/Claim");
const app = express();
const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/campus_lost_found";
mongoose.connect(uri).then(() => console.log("MongoDB connected")).catch(e => console.log(e.message));
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(session({secret:process.env.SESSION_SECRET || "change-this-secret",resave:false,saveUninitialized:false,store:MongoStore.create({mongoUrl:uri}),cookie:{maxAge:86400000}}));
app.use("/uploads",express.static(path.join(__dirname,"uploads")));
app.use(express.static(path.join(__dirname,"public")));
app.use("/api/auth",require("./routes/auth"));
app.use("/api/items",require("./routes/items"));
app.use("/api/claims",require("./routes/claims"));
app.get("/api/dashboard",async(req,res)=>{
 if(!req.session.userId)return res.status(401).json({message:"Please log in first."});
 try{
  const [myItems,myClaims]=await Promise.all([
   Item.find({postedBy:req.session.userId}).sort({createdAt:-1}),
   Claim.find({claimedBy:req.session.userId}).populate("item").sort({createdAt:-1})
  ]);
  res.json({myItems,myClaims});
 }catch(e){res.status(500).json({message:"Dashboard error."});}
});
app.get("/api/admin/stats",async(req,res)=>{
 if(!req.session.userId||req.session.role!=="admin")return res.status(403).json({message:"Admin access only."});
 const [items,claims,users,pendingClaims]=await Promise.all([
  Item.countDocuments(),Claim.countDocuments(),User.countDocuments(),Claim.countDocuments({status:"Pending"})
 ]);
 res.json({items,claims,users,pendingClaims});
});
app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
app.listen(process.env.PORT||3000,()=>console.log("Open http://localhost:"+(process.env.PORT||3000)));
