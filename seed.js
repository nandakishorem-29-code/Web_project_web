require("dotenv").config();
const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");
const User=require("./models/User");
const Item=require("./models/Item");
async function seed(){
 await mongoose.connect(process.env.MONGO_URI||"mongodb://127.0.0.1:27017/campus_lost_found");
 const email=process.env.ADMIN_EMAIL||"admin@campus.edu";
 let admin=await User.findOne({email});
 if(!admin)admin=await User.create({name:"Campus Admin",email,password:await bcrypt.hash(process.env.ADMIN_PASSWORD||"Admin123!",10),role:"admin"});
 await Item.deleteMany({});
 const rows=[
 ["Black Water Bottle","Accessories","Black steel bottle with a small sticker.","Library","2026-11-24","Lost"],
 ["Scientific Calculator","Electronics","Casio calculator in a grey pouch.","Block A","2026-11-25","Found"],
 ["Blue Notebook","Books","Blue notebook with mathematics notes.","Cafeteria","2026-11-22","Lost"],
 ["Wireless Earbuds Case","Electronics","White charging case. No earbuds inside.","Auditorium","2026-11-26","Found"],
 ["Student ID Card","Other","ID card found near the main entrance.","Main Gate","2026-11-27","Found"],
 ["Grey Hoodie","Clothing","Grey hoodie left on a classroom chair.","Block B","2026-11-21","Lost"],
 ["USB Drive","Electronics","Small red 32GB USB drive.","Computer Lab","2026-11-23","Found"],
 ["Black Umbrella","Accessories","Foldable umbrella with a curved handle.","Parking Area","2026-11-20","Lost"],
 ["Programming Textbook","Books","Introductory programming textbook.","Library","2026-11-28","Found"],
 ["Silver Keychain","Accessories","Two keys with a round silver keychain.","Sports Ground","2026-11-29","Lost"]
 ];
 await Item.insertMany(rows.map(r=>({itemName:r[0],category:r[1],description:r[2],location:r[3],date:new Date(r[4]),type:r[5],postedBy:admin._id})));
 console.log("Seed complete: admin and 10 sample items created.");
 console.log("Admin:",email,"Password:",process.env.ADMIN_PASSWORD||"Admin123!");
 await mongoose.disconnect();
}
seed().catch(e=>{console.error(e);process.exit(1);});
