const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true}))

// middleware ::

app.use(function(req, res, next){
    console.log("middle is runnig");
    next();
})

app.get("/", function(req, res){
    res.send("running");
})



app.listen(3000,function(){
    console.log("it is runnig");
});