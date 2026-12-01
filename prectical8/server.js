const express=require('express');

const app=express();

app.get('/',(req,res)=>
{
    res.send("welcome to  node.js and express!");
});

app.get('/About',(req,res)=>
{
    res.send("this is about page");
});

app.get('/contact', (req, res) => {
    res.send("Contact Us at contact@example.com");
});
app.listen(5000,()=>{
    console.log("server is running on port 5000");
});