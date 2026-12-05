
//External Modules
const express=require('express');

//Local Modules
const requestHandler=require('./user');

const app=express();

app.use((req , res , next)=>
{
    console.log("Came in the first middleware",req.url , req.method);
    next();
});

app.use((req , res , next)=>
{
    console.log("Came in the second middleware",req.url , req.method);
    res.send('<p>Hello World!</p>');
});


app.listen(3000,()=>{
    console.log('Server is running on port 3000 :','http://localhost:3000');
});

//run npm init to create package.json file