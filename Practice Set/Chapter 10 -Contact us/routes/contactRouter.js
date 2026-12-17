//Core module
const path = require('path');

//External module
const express = require('express');

//Local module
const rootdir = require('../utils/pathUtils');
const contactRouter = express.Router();


contactRouter.get("/contact-us", (req, res, next) => 
{
    res.sendFile(path.join(rootdir,'views','contact-us.html'));
});

contactRouter.post("/contact-us", (req, res, next) => 
{
    console.log(req.body);
    res.sendFile(path.join(rootdir,'views','contact-success.html'));
});

module.exports = contactRouter;