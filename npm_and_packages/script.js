const express = require("express");

//console.log(typeof express);//  type of express is function :: 

const app = express();

app.get("/", function(req, res){
    res.send("hello brother");
})

app.listen(3000);