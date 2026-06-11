const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
app.use(cookieParser())


// for encryption

app.get("/", function (req, res) {
    bcrypt.genSalt(10, function(err, salt) {
        bcrypt.hash("polololo", salt, function(err, hash) {
            console.log(hash);   
        });
    });
})

// for decryption

app.get("/", function(req, res){// it is hash $2b$10$lODtxRH9S0s16ZGnWC.6yeu7nQ7BMovotGu3NSB2nQn6M2ZM.ROy2 << match hash == silent >>
    bcrypt.compare("silent", "$2b$10$lODtxRH9S0s16ZGnWC.6yeu7nQ7BMovotGu3NSB2nQn6M2ZM.ROy2", function(err, result) {
        console.log(result);
    
 });
 })




// app.get("/", function(req , res){
//     res.cookie("name", "praveen")
//     res.send("done it");
// })

// app.get("/read", function(req, res) {
//     console.log(req.cookies);
    
//     res.send("hello soniya");
// })

app.listen(3000);