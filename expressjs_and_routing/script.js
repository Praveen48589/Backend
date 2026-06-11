const express = require("express");
const app = express();  

app.use(express.json());// this change json data into the readable data :: 
app.use(express.urlencoded({ extended: true}));// this change  url_encoded data into the readable data :: 

// urlencoded means html forms data < true for complex data > <false for flat data> 

// <flat data means simple json object data > and <complex data means nested object data > 

// Middleware one :: 
/*app.use(function(req, res, next){
    console.log("Middle is running");
    next();                         // next forward request from middleware to route of the server   
})*/

// Middleware second :: 
// app.use(function(req, res, next){
//     console.log("second middleware is running ");// you can run multiple middleware before routi ng :: 
//     next();
// })

app.get('/', function(req, res){   // you can run this on localhost:3000
    res.send("hello brother");
})

app.get("/profile", function(req, res, next){   // when you run localhost:3000/profile and you can give any name replace of profile like >> 12 @#$ >> 
    return next(new Error("Something went wrong"))
});

app.use((err, req, res, next) => {     // for error handling :: 
  console.error(err.stack)
  res.status(500).send('Something went wrong I don`t have idea')
})


app.listen(3000);