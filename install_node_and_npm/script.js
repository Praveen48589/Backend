const fs = require('fs');


// To write something in the file and create it :: name is hey.txt and it,s content is hey kaise ho aap log ::

fs.writeFile("hey.txt", "hey kaise ho aap log ", function(err){
    if(err) console.error(err);
    else console.log("done it");
})

// for append something in the file content :

// fs.appendFile("hello.txt", "hum acche hai sir", function(err){
//     if(err) console.error(err);
//     else console.log("done it");
// })


// To rename the file name 

// fs.rename("hey.txt", "hello.txt", function(err){
//     if(err) console.error(err);
//     else console.log("done it ");
// })

// To copy the file and make it int the another directory with same content ::

// fs.copyFile("hello.txt", "../fundamentals_js/chacha.txt", function(err){ // copy file in the another folder :: 
//     if(err) console.error(err.message);// give it message 
//     else console.log("done it");
// })

// To remove or delete the file 

// fs.unlink("chacha.txt", function(err){   // give the path in the double qoutes :: 
//     if(err) console.error(err);
//     else console.log("remove");
// })


//To remove the directory :: 

// fs.rm("../copy", {recursive: true}, function(err){
//     if(err) console.error(err);
//     else console.log("remove it");
// })