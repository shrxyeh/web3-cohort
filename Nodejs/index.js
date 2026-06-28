const express=require("express");
const app=new express();

app.get('/asd',function(req,res)
{
    res.send("Hello World");
})

app.listen(3000);