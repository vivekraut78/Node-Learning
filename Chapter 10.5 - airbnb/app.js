//External module
const express=require("express");

//Local module
const userRouter=require('./routes/userRouter');
const hostRouter = require("./routes/hostRouter");

const app=express();


app.use(express.urlencoded());
app.use(userRouter);
app.use(hostRouter)

app.listen(3000,()=>
{
    console.log("Server is running on port 3000 http://localhost:3000");
});