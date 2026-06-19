const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET = "secret123";

router.post("/signup", async (req,res)=>{
  const hashed = await bcrypt.hash(req.body.password,10);
  const user = new User({...req.body, password: hashed});
  await user.save();
  res.json({message:"User created"});
});

router.post("/login", async (req,res)=>{
  const user = await User.findOne({email:req.body.email});
  if(!user) return res.status(400).send("No user");

  const valid = await bcrypt.compare(req.body.password,user.password);
  if(!valid) return res.status(400).send("Wrong password");

  const token = jwt.sign({id:user._id}, SECRET);
  res.json({token,user});
});

module.exports = router;