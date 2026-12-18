//Core Modules
const path=require("path");

//External module
const express=require("express");

//Local module
const userRouter=require('./routes/userRouter');
const hostRouter = require("./routes/hostRouter");
const rootDir=require("./utils/pathUtils");

const app=express();

app.use(express.urlencoded());
app.use("/user",userRouter);
app.use("/host",hostRouter);

app.get("/",(req,res)=>
{
    res.redirect("/user");
});

app.use((req,res)=>
{
    res.status(404).sendFile(path.join(__dirname,"views/404.html"));
});

app.listen(3000,()=>
{
    console.log("Server is running on port 3000 http://localhost:3000");
});