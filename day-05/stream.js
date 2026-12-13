const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname,"message.txt");
const readStream = fs.createReadStream(filePath, {
              encoding:"utf8"
});

readStream.on("data",(chunk)=>{
              console.log("New chunk received:");
              console.log(chunk)
});
readStream.on("end",()=>{
              console.log("Finished reading the file.");
});

readStream.on("error",(error) =>{
              console.log("Error:",error.message);
});