const router = require("express").Router();
const axios = require("axios");

router.post("/tips", async(req,res)=>{
  const {footprint} = req.body;

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model:"gpt-4o-mini",
      messages:[
        {role:"user",content:`Give eco tips for footprint ${footprint}`}
      ]
    },
    {
      headers:{
        Authorization:`Bearer ${process.env.OPENAI_API_KEY}`
      }
    }
  );

  res.json({tips:response.data.choices[0].message.content});
});

module.exports = router;