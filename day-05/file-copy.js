const fs = require("fs");
const path = require("path");
const { pipeline } = require("stream");

const filename = process.argv[2];

if(!filename){
              console.log("Please provide a filename.");
}else{
              const source = path.join(__dirname,filename);
              const destination = path.join(__dirname,"backup.txt");
              
              const readStream = fs.createReadStream(source);
              const writeStream = fs.createWriteStream(destination);

pipeline(readStream,writeStream,(error)=>{
              if(error){
                            console.log("Copy failed:",error.message);
              }else{
                            console.log("File copied successfully!");
              }

});
}