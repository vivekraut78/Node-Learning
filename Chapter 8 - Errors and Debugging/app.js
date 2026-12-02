const http=require('http');
const testingSyntax=require('./syntax')
const runtime=require('./runtime');
const Logical=require('./Logical');

const server=http.createServer((req,res)=>
{
    console.log(req.url,req.method);
    //testingSyntax(); 
    //runtime();
    Logical();
});

server.listen(3000,()=>{
    console.log('Server is running on port 3000 :','http://localhost:3000');
});


//run npm init to create package.json file
