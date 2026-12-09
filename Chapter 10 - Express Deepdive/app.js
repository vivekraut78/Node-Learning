const express = require('express');
const app = express();

const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded());

app.use((req, res, next) => 
{
    console.log("First dummy Middleware",req.url,req.method);
    next();
});

app.use((req, res, next) => 
{
    console.log("Second dummy Middleware",req.url,req.method);
    next();
});

// app.use((req, res, next) => 
// {
//     console.log("Third Middleware",req.url,req.method);
//     return res.send("<h1>Welcome to Express.js</h1>");
// });

app.get('/', (req, res, next) => 
{
    console.log("Handling / for GET ",req.url,req.method);
    res.send("<h1>Welcome to Express.js</h1>");
});

app.get('/contact-us', (req, res, next) => 
{
    console.log("Handling /contact-us for GET ",req.url,req.method);
    res.send
    (`
        <h1>Please give your details</h1>
        <form action="/contact-us" method="POST">
            <input type="text" name="name" placeholder="Enter your name" />
            <input type="email" name="email" placeholder="Enter your email" />
            <input type="submit"></input>
        </form>
    `);
});

app.post('/contact-us', (req, res, next) => 
{
    console.log("First Handling",req.url,req.method,req.body);
    next();
});

app.use(bodyParser.urlencoded());

app.post('/contact-us', (req, res, next) => 
{
    console.log("Handling /contact-us for POST ",req.url,req.method,req.body);
    res.send(`<h1>We will contact you shortly</h1>`);
});



app.listen(3000, () => 
{
    console.log('Server is running on port 3000, http://localhost:3000');
});