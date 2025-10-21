const express = require("express");

const app= express();


const Home= (req,res) =>{
    res.send("This is the Homepage");
};

const About =  (req,res) =>{
    res.send("This is the about page");
};
const Products =  (req,res) =>{
    res.send("This is the about page");
};
const Contact =  (req,res) =>{
    res.send("This is the about page");
};
const Services =  (req,res) =>{
    res.send("This is the about page");
};

app.get("/",Home);
app.get("/about",About);
app.get("/products",Products);
app.get("/services",Services);
app.get("/Contact",Contact);

app.listen(3000,()=>{
    console.log("Server is running on Port 3000");
});

