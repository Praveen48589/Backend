const express = require("express");
const mongoose = require("mongoose");

const app = express();

const userModel = require("./usermodel");

app.get("/", (req, res) => {
    res.send("it is runnig");
})

app.get("/create", async (req, res) => {// create  data 
    let createUser = await userModel.create({
        name: "praveen",
        email: "praveen234@gmail.com",
        username: "harsh"
    })

    res.send(createUser);
})

app.get("/update", async(req, res) => {// update data :: 
    let userupdate = await userModel.findOneAndUpdate({name: "Praveen singh tomar"}, {new: true});
    res.send(userupdate);
})

app.get("/read", async (req, res) => {
    let users = await userModel.find({name: "praveen"});
    res.send(users);
})

app.get("/delete", async (req, res) => {
    let users = await userModel.findOneAndDelete({username: "harsh"});
    res.send(users); 
})

app.listen(3000);