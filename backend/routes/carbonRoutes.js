const router = require("express").Router();

router.post("/calculate",(req,res)=>{
  const {transport,electricity,food} = req.body;

  const footprint =
    transport*0.21 +
    electricity*0.5 +
    food*0.3;

  res.json({
    footprint,
    message: footprint>50 ? "Reduce usage" : "Good job!"
  });
});

module.exports = router;