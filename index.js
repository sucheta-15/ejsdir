const express = require("express");
const app = express();

const port = 8080;
app.set("view engine", "ejs");

// app.get("/",(req,res) => {
// res.send("this is home");
// });

app.get("/",(req , res) => {
res.render("home.ejs");
});

app.get("/rolldice",(req , res) => {
res.render("rolldice.ejs");
});

// app.get("/rolldice",(req , res) => {
//     let diceval = Math.floor(Math.random()*6) + 1;
// res.render("rolldice.ejs" ,{num:diceval});
// });
// we can use the keyword num inside the ejs tag in h3 instead of writing the random value method

app.get("/ig/:username",(req , res) => {
    let {username} = req.params;
    const instadata = require("./data.json");
    const data = instadata[username];
    if(data){
    res.render("instagram.ejs" , {data});
   } else{
    res.render("error.ejs");
   }
    
});

app.get("/rolldicecheck",(req , res) => {
    let diceval = Math.floor(Math.random()*6) + 1;
 res.render("conditional.ejs" ,{diceval});
 });

app.listen(port,() => {
    console.log(`listening on port ${port}`);
});


