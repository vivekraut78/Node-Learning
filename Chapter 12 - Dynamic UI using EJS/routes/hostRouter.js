//Core Modules
const path=require("path");

//External Module
const express = require("express");
const hostRouter=express.Router();

//Locale Module
const rootDir=require("../utils/pathUtils");

hostRouter.get("/add-home",(req,res,next)=>
{
    res.sendFile(path.join(rootDir,"views","addHome.html"));
});

const registeredHomes=[]

hostRouter.post("/add-home",(req,res,next)=>{   
    console.log("Home registeration successful for :",req.body,req.body.houseName);
    registeredHomes.push(req.body);
    res.sendFile(path.join(rootDir,"views","homeAdded.html"));
});

exports.hostRouter=hostRouter;
exports.registeredHomes=registeredHomes;