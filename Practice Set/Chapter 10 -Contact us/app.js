//Core module
const path = require('path');

//Local module
const rootdir = require('./utils/pathUtils');
const express = require('express');
const app = express();
const homeRouter = require('./routes/homeRouter');
const contactRouter = require('./routes/contactRouter');

app.use(express.urlencoded({extended:false}));


app.use(homeRouter);
app.use(contactRouter);

app.use((req, res, next) =>
{
    res.status(404).sendFile(path.join(rootdir,'views','404.html'));
});

app.listen(3000, () => 
{
    console.log('Server is running on port 3000, http://localhost:3000');
});