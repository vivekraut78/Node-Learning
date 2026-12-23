//Core Modules
const path=require("path");

//External module
const express=require("express");

//Local module
const userRouter=require('./routes/userRouter');
const {hostRouter} = require("./routes/hostRouter");
const rootDir=require("./utils/pathUtils");

const app=express();
app.set('view engine','ejs');
app.set('views','views')

app.use(express.urlencoded());
app.use("/user",userRouter);
app.use("/host",hostRouter);


//Serving static files  /Add this to make CSS file available to the browser. This is the only way to serve static files in express.
app.use(express.static(path.join(rootDir,"public")));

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