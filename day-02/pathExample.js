const fs = require("fs");
const path =  require("path");

//Get the current directory 
const currentFolder = __dirname;

//Build the file path 
const filePath = path.join(currentFolder,"student.txt");

//Read the file
fs.readFile(filePath, "utf8", (error,data)=> {
              if(error){
                            console.log("Error:", error.message);
                            return;
              }
              console.log(data);
});
