require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/carbonDB")
.then(()=>console.log("DB connected"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/carbon", require("./routes/carbonRoutes"));
app.use("/api/rewards", require("./routes/rewardRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

app.listen(5000, ()=>console.log("Server running"));