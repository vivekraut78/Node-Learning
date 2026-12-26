//Core modules
const path=require("path");

//External Module
const express = require("express");
const userRouter=express.Router();

//Locale Module
const { registeredHomes } = require("./hostRouter");

userRouter.get("/",(req,res,next)=>
{
    console.log(registeredHomes);
    res.render("home",{registeredHomes:registeredHomes , pageTitle: ' Airbnb Home'});
});

module.exports= userRouter;