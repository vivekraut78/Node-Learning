//Core modules
const path=require("path");

//External Module
const express = require("express");
const userRouter=express.Router();

//Locale Module
const rootDir=require("../utils/pathUtils");
const { registeredHomes } = require("./hostRouter");

userRouter.get("/",(req,res,next)=>
{
    console.log(registeredHomes);
    res.sendFile(path.join(rootDir,"views","home.html"));
});

module.exports= userRouter;