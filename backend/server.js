require("dotenv").config();
const cors=require("cors")
const express=require("express");
const connectDB=require("./config/connectdb")
const app=express();
connectDB();

app.use(express.json());
app.use(cors({ origin: "https://thinkboard-theta.vercel.app" }));
// app.use(require("./middlewares/rateLimiter"))


app.use("/api/notes",require("./routes/noteRoutes"))
const PORT= process.env.PORT || 4000;
app.listen(PORT,()=>{
console.log(` SERVER LISTEN ON PORT ${PORT} `);
});
