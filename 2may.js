const fs = require("fs");
const os = require("os")
fs.appendFile("visitor.txt","here i can append anything according to command of Mr ayush" ,(err,data)=>{
    if(err){
        console.log(err);
    }else{
        console.log("file added");
    }
})

fs.readFile("demo.txt","UTF-8",(data, err)=>{
    if(err){
        console.log(err);
    }else{
        cosole.log(data);
    }
})

fs.copyFile("demo.txt","backup_file.txt",(err,data)=>{
    if(err){
        console.log(err);
    }else{
        console.log("backup done");
    }
})

// fs.unlink("visitor.txt",(err)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log("deleted");
//     }
// })





/*add new file print details
read and print  visitor
backup of file
clear visitor
serverinfo on json
*/