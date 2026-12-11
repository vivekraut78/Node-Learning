//External module
const express=require("express");

//Local module
const userRouter=require('./routes/userRouter');
const hostRouter = require("./routes/hostRouter");

const app=express();

app.use(express.urlencoded());
app.use("/user",userRouter);
app.use("/host",hostRouter)

app.use((req,res)=>
{
    res.status(404).send(`<h1>Your page was not found on airbnb</h1>`)
});

app.listen(3000,()=>
{
    console.log("Server is running on port 3000 http://localhost:3000");
});