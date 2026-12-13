const fs = require("fs");
const path = require("path");

async function readFiles() {
            try { 
              console.log("Starting...");

              const messagePath = path.join(__dirname,"message.txt");
              const studentPath = path.join(__dirname,"student.txt");

              const [message,student ] = await Promise.all ([fs.promises.readFile(messagePath,"utf8"),
              
                fs.promises.readFile(studentPath,"utf8") ]);

              console.log("Message:",message);
              console.log("Student:",student);
              console.log("Finished!");
           } catch (error){
              console.log("Something went wrong:",error.message);
           }  
} 
readFiles();