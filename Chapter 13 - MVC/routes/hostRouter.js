//Core Modules
const path=require("path");

//External Module
const express = require("express");
const hostRouter=express.Router();

//Locale Module
const rootDir=require("../utils/pathUtils");
const homesController= require("../controllers/home");

hostRouter.get("/add-home",homesController.getAddHome);
hostRouter.post("/add-home",homesController.postAddHome);

exports.hostRouter=hostRouter;