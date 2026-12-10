//External module
const express=require("express");

const app=express();

app.use((req,res,next)=>
{
    console.log(req.url,req.method);
    next();
});

app.get("/",(req,res,next)=>
{
    res.send
    (`
        <h1>Welcome to Airbnb</h1>
        <a href="/add-home">Add Home</a>
    `);
});

app.get("/add-home",(req,res,next)=>
{
    res.send
    (`
        <h1>Register you home here</h1>
        <form action="/add-home" method="POST">
            <input type="text" name="name" placeholder="Enter your name" required>
            <input type="submit">
        </form>    
    `);
});
app.use(express.urlencoded());

app.post("/add-home",(req,res,next)=>
{
    console.log(req.body);
    res.send
    (`
        <h1>Home Registered Successfully</h1>
            <a href="/">Go to home</a>

    `);
});

app.listen(3000,()=>
{
    console.log("Server is running on port 3000 http://localhost:3000");
});