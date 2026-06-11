const  express = require("express");
const app = express();
const path = require("path");


app.use(express.json());// both are called parser ::
app.use(express.urlencoded({ extended: true}));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs"); // set up ejs as a engine :: 

app.get("/", function(req, res){
    res.render("index", { name:"Praveen singh tomar"});
});

app.get("/profile/:username",function(req, res){// it is make route dyanamic :: 
    res.send("welcome , "+req.params.username);
})

app.get("/profile/:username/:age",function(req, res){// it is make route dyanamic :: 
    //res.send("second routing example :");
    //res.send(req.params);
    res.send(`welcome ${req.params.username} of ${req.params.age}`);        
})

app.listen(3000, function(){
    console.log("it is runnig");
});

// console.log(__dirname+"/public/images");   output >> C:\Users\tomar\OneDrive\Desktop\BACKEND_LEARNING\mini_project_and_dyanamic_routng/public/images
