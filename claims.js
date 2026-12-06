const router=require("express").Router();
const Claim=require("../models/Claim");
const Item=require("../models/Item");
const {requireLogin,requireAdmin}=require("../middleware/auth");
router.post("/",requireLogin,async(req,res)=>{
 try{
  const {itemId,message}=req.body;
  if(!itemId||!message)return res.status(400).json({message:"Item and claim message required."});
  const item=await Item.findById(itemId);
  if(!item)return res.status(404).json({message:"Item not found."});
  if(item.postedBy.toString()===req.session.userId.toString())return res.status(400).json({message:"You cannot claim your own item."});
  if(await Claim.findOne({item:itemId,claimedBy:req.session.userId}))return res.status(409).json({message:"You already claimed this item."});
  const claim=await Claim.create({item:itemId,claimedBy:req.session.userId,message});
  res.status(201).json({message:"Claim submitted.",claim});
 }catch(e){res.status(500).json({message:"Could not submit claim."});}
});
router.get("/mine",requireLogin,async(req,res)=>res.json(await Claim.find({claimedBy:req.session.userId}).populate("item").sort({createdAt:-1})));
router.get("/admin/all",requireAdmin,async(req,res)=>res.json(await Claim.find().populate("item").populate("claimedBy","name email").sort({createdAt:-1})));
router.put("/:id/status",requireAdmin,async(req,res)=>{
 try{
  const {status}=req.body;
  if(!["Pending","Approved","Rejected"].includes(status))return res.status(400).json({message:"Invalid status."});
  const claim=await Claim.findByIdAndUpdate(req.params.id,{status},{new:true}).populate("item");
  if(!claim)return res.status(404).json({message:"Claim not found."});
  if(status==="Approved")await Item.findByIdAndUpdate(claim.item._id,{status:"Claimed"});
  res.json({message:"Claim updated.",claim});
 }catch(e){res.status(400).json({message:"Could not update claim."});}
});
module.exports=router;
