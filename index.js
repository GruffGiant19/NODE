const express = require("express");


const server = express()

// CONTROLLERS
const home = (req,res)=>{
  res.send('hello home home')
}

const about = (req,res)=>{
  res.send('hello about home')
}

// routes
server.get('./about',about)
server.use('/',home)

// initialization
server.listen(3000,()=>console.log("hello"))