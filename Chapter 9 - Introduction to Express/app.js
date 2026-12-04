//Core Modules
const http=require('http');

//External Modules
const express=require('express');

//Local Modules
const requestHandler=require('./user');

const server=http.createServer(requestHandler);

server.listen(3000,()=>{
    console.log('Server is running on port 3000 :','http://localhost:3000');
});

//run npm init to create package.json file