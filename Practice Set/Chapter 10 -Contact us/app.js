const express = require('express');
const app = express();

app.get('/', (req, res, next) => 
{
    console.log("Handling / for GET ",req.url,req.method);
    res.send();
});

app.get('/contact-us', (req, res, next) => 
{
    console.log("Handling /contact-us for GET ",req.url,req.method);
    res.send
    (`
        
    `);
});

app.post('/contact-us', (req, res, next) => 
{
    console.log("Handling /contact-us for POST ",req.url,req.method);
    res.send(``);
});



app.listen(3000, () => 
{
    console.log('Server is running on port 3000, http://localhost:3000');
});