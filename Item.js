const mongoose=require("mongoose");
const schema=new mongoose.Schema({
 itemName:{type:String,required:true,trim:true},category:{type:String,required:true},
 description:{type:String,required:true},location:{type:String,required:true},
 date:{type:Date,required:true},type:{type:String,enum:["Lost","Found"],required:true},
 image:{type:String,default:""},status:{type:String,enum:["Open","Claimed","Returned"],default:"Open"},
 postedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}
},{timestamps:true});
module.exports=mongoose.model("Item",schema);
