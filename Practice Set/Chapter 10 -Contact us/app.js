const express = require('express');
const app = express();
const homeRouter = require('./routes/homeRouter');
const contactRouter = require('./routes/contactRouter');

app.use(express.urlencoded({extended:false}));


app.use(homeRouter);
app.use("/contact-us",contactRouter);



app.listen(3000, () => 
{
    console.log('Server is running on port 3000, http://localhost:3000');
});