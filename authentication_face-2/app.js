const express = require('express');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
const path = require("path");
app.use(express.static(path.join(__dirname, "public")));
const cookieParser = require("cookie-parser");
app.use(cookieParser());        
const userModel = require("./models/user");

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.set("view engine", "ejs");
app.get("/", function(req, res){
    res.render("index");
});


app.post("/create", (req, res) => {
    let {username, email, password, age} = req.body;
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            let createdUser = await userModel.create({
                username,
                email,
                password: hash,
                age  
            });
            
            let token = jwt.sign({email}, "shhhhhhhh");
            res.cookie("token", token);
            res.send(createdUser);
        })
    }) 
});

app.get("/logout", function(req, res){// This is for logout by removing cookies
    res.cookie("token", "");
    res.redirect("/");
});

app.get("/login", function(req, res){
    res.render("login");
});

app.post("/login", async (req, res) => {
    let user = await userModel.findOne({email: req.body.email});
    if(!user) return res.send("Something went wrong");

    bcrypt.compare(req.body.password, user.password, function(err, result){
        if(result){
            let token = jwt.sign({email: user.email}, "shhhhhhhh");
            res.cookie("token", token);
            res.send("yes your are login");
        }
        else res.send("Something went wrong");
    })
});



app.listen(3000);