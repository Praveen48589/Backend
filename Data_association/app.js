const express = require("express");
const app = express();

const userModel = require("./models/user");
const postModel = require("./models/post");

app.get("/", function (req, res){
    res.send("hey buddy");
})

app.get("/create", async function (req, res){
    let user = await userModel.create({
        username: "praveen",
        age: 21,
        email:"praveen@gmail.com"
    });
    res.send(user);
})

app.get("/post/create", async (req, res) => {
    let post = await postModel.create({
        postdata: "Aur bhai log kaise ho yarr !!!",
        user: "691617a72f7408b7af4e82fd",
    })
    let user = await userModel.findOne({_id: "691617a72f7408b7af4e82fd"});
    user.posts.push(post._id);
    await user.save();          
    res.send({post, user});
})

app.listen(3000);
