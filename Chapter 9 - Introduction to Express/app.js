//External Modules
const express=require('express');

const app=express();

app.use("/",(req , res , next)=>
{
    console.log("Came in the first middleware",req.url , req.method);
    res.send("<h1>Came from the first middleware</h1>");
    next();
});

app.use("/",(req , res , next)=>
{
    console.log("Came in the another middleware",req.url , req.method);
    res.send("<h1>Came from the another middleware</h1>");
    next();
});

app.post("/submit-details",(req , res , next)=>
{
    console.log("Came in the second middleware",req.url , req.method);
});

app.listen(3000,()=>
{
    console.log('Server is running on port 3000 :','http://localhost:3000');
});

//run npm init to create package.json file