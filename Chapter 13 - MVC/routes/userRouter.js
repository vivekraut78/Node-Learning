//External Module
const express = require("express");
const userRouter=express.Router();

//Locale Module
const homesController = require("../controllers/home");

userRouter.get("/",homesController.getHome);

module.exports= userRouter;