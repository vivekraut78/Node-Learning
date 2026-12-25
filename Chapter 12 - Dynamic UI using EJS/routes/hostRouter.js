//Core Modules
const path=require("path");

//External Module
const express = require("express");
const hostRouter=express.Router();

//Locale Module
const rootDir=require("../utils/pathUtils");

hostRouter.get("/add-home",(req,res,next)=>
{
    res.render("addHome" , {pageTitle:'Add home to Airbnb'});
});

const registeredHomes=[]

hostRouter.post("/add-home",(req,res,next)=>{   
    console.log("Home registeration successful for :",req.body,req.body.houseName);
    registeredHomes.push(req.body);
    res.render("homeAdded", {pageTitle:'Home Added Successfully'});
});

exports.hostRouter=hostRouter;
exports.registeredHomes=registeredHomes;