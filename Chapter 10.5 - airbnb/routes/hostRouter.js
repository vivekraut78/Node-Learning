//Core Modules
const path=require("path");

//External Module
const express = require("express");
const hostRouter=express.Router();

hostRouter.get("/add-home",(req,res,next)=>
{
    res.sendFile(path.join(__dirname,"../views/add-home.html"));
});

hostRouter.post("/add-home",(req,res,next)=>
{   
    res.sendFile(__dirname,"../views/homeAdded.html");
    console.log(req.body);
});

module.exports=hostRouter; 