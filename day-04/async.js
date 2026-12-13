const fs = require("fs");
const path = require("path");

const messagePath  = path.join(__dirname,"message.txt");
const studentPath = path.join(__dirname,"student.txt");

console.log("1.Starting...");

Promise.all([
              fs.promises.readFile(messagePath,"utf8"),
              fs.promises.readFile(studentPath,"utf8")

])

.then(([message,student])=>{
              console.log("2.Message:",message);
              console.log("3.Student:",student);
              console.log("4.Finished!");
})
.catch((error)=>{
              console.log("Error:",error.message)
});


/*
const fs = require("fs");
const path = require("path");

const messagePath  = path.join(__dirname,"message.txt");
const studentPath = path.join(__dirname,"student.txt")


 fs.readFile(messagePath ,"utf8",(error,data)=>{
              if(error){
                            console.log("Message Error:",error.message);
                            return;
              }
              console.log("Message:",data);
 });
fs.readFile(studentPath ,"utf8",(error,data)=>{
              if(error){
                            console.log("Student Error:",error.message);
                            return;
              }
              console.log("Student:",data);
 });



*/