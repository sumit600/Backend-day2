const express  = require('express')

const app = express() //server instance crate krma

app.get('/',(rep,res)=>{
    res.send("hello world")
})

app.get("/about",(req,res)=>{
    res.send("this is about page")
})
app.get("/home",(req,res)=>{
    res.send("this is home page")
})

app.listen(3000) // server start krna



