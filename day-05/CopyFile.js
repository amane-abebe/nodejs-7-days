/*const fs = require("fs");
const path  = require("path");

const source = path.join(__dirname,"message.txt");
const destination = path.join(__dirname,"copy.txt");

const readStream = fs.createReadStream(source);
const writeStream = fs.createWriteStream(destination);

readStream.pipe(writeStream);
writeStream.on("finish",() =>{
              console.log("File copied successfully!");
});

readStream.on("error",(error) => {
              console.log("Reading error:",error.message);
});

writeStream.on("error",(error)=>{
              console.log("Writing error:", error.message);
});*/
const fs = require("fs");
const path  = require("path");
const { pipeline } = require("stream");

const source = path.join(__dirname,"message.txt");
const destination = path.join(__dirname,"copy1.txt");

const readStream = fs.createReadStream(source);
const writeStream = fs.createWriteStream(destination);

pipeline(readStream,writeStream,(error)=>{
              if(error){
                            console.log("Copy failed:",error.message);
              }else{
                            console.log("File copied successfully!");
              }

});
