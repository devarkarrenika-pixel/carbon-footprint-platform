const router = require("express").Router();
const Reward = require("../models/Reward");
const User = require("../models/User");

router.get("/", async(req,res)=>{
  res.json(await Reward.find());
});

router.post("/redeem", async(req,res)=>{
  const {userId,rewardId} = req.body;

  const user = await User.findById(userId);
  const reward = await Reward.findById(rewardId);

  if(user.ecoPoints < reward.pointsRequired)
    return res.status(400).send("Not enough points");

  user.ecoPoints -= reward.pointsRequired;
  await user.save();

  res.json({coupon:reward.code});
});

module.exports = router;