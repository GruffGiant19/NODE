const express = require("express");
const path = require("path");

const app= express();

app.use(express.static(path.join(__dirname, "public")));

const Home= (req,res) =>{
    res.sendFile(path.join(__dirname,"views","index.html"));
};

const About =  (req,res) =>{
    res.sendFile(path.join(__dirname,"views","about.html"));
};
const Products =  (req,res) =>{
    res.sendFile(path.join(__dirname,"views","product.html"));
const Contact =  (req,res) =>{
    res.sendFile(path.join(__dirname,"views","contact.html"));
};
const Services =  (req,res) =>{
    res.sendFile(path.join(__dirname,"views","services.html"));
};

app.get("/",Home);
app.get("/about",About);
app.get("/products",Products);
app.get("/services",Services);
app.get("/Contact",Contact);

app.listen(3000,()=>{
    console.log("Server is running on Port 3000");
});

