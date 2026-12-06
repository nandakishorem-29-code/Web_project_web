const router=require("express").Router();
const multer=require("multer");
const path=require("path");
const Item=require("../models/Item");
const Claim=require("../models/Claim");
const {requireLogin,requireAdmin}=require("../middleware/auth");
const storage=multer.diskStorage({
 destination:(req,file,cb)=>cb(null,path.join(__dirname,"..","uploads")),
 filename:(req,file,cb)=>cb(null,Date.now()+path.extname(file.originalname))
});
const upload=multer({storage,limits:{fileSize:2*1024*1024},fileFilter:(req,file,cb)=>{
 if(file.mimetype.startsWith("image/"))cb(null,true);else cb(new Error("Only image files are allowed."));
}});
router.get("/",async(req,res)=>{
 try{
  const f={};
  if(req.query.search)f.itemName={$regex:req.query.search,$options:"i"};
  if(req.query.category)f.category=req.query.category;
  if(req.query.location)f.location={$regex:req.query.location,$options:"i"};
  if(req.query.type)f.type=req.query.type;
  if(req.query.status)f.status=req.query.status;
  const sort=req.query.sort==="oldest"?{date:1}:{date:-1};
  res.json(await Item.find(f).populate("postedBy","name").sort(sort));
 }catch(e){res.status(500).json({message:"Could not retrieve items."});}
});
router.post("/",requireLogin,upload.single("image"),async(req,res)=>{
 try{
  const {itemName,category,description,location,date,type}=req.body;
  if(!itemName||!category||!description||!location||!date||!type)return res.status(400).json({message:"Complete all required fields."});
  const item=await Item.create({itemName,category,description,location,date,type,image:req.file?"/uploads/"+req.file.filename:"",postedBy:req.session.userId});
  res.status(201).json({message:"Report created.",item});
 }catch(e){res.status(500).json({message:e.message||"Could not create report."});}
});
router.put("/:id",requireLogin,async(req,res)=>{
 try{
  const item=await Item.findById(req.params.id);
  if(!item)return res.status(404).json({message:"Item not found."});
  if(item.postedBy.toString()!==req.session.userId.toString()&&req.session.role!=="admin")return res.status(403).json({message:"You cannot edit this item."});
  ["itemName","category","description","location","date","type","status"].forEach(k=>{if(req.body[k]!==undefined)item[k]=req.body[k];});
  await item.save();res.json({message:"Item updated.",item});
 }catch(e){res.status(400).json({message:"Invalid item ID or update."});}
});
router.delete("/:id",requireLogin,async(req,res)=>{
 try{
  const item=await Item.findById(req.params.id);
  if(!item)return res.status(404).json({message:"Item not found."});
  if(item.postedBy.toString()!==req.session.userId.toString()&&req.session.role!=="admin")return res.status(403).json({message:"You cannot delete this item."});
  await Claim.deleteMany({item:item._id});await item.deleteOne();res.json({message:"Item deleted."});
 }catch(e){res.status(400).json({message:"Could not delete item."});}
});
router.get("/admin/all",requireAdmin,async(req,res)=>res.json(await Item.find().populate("postedBy","name email").sort({createdAt:-1})));
module.exports=router;
