const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname,"order.txt");

const writeStream = fs.createWriteStream(filePath);

writeStream.write("Order 1:Coffee\n");
writeStream.write("Order 2:Tea\n");
writeStream.write("Order 3:Juice\n");

writeStream.end();

writeStream.on("finish",()=>{
              console.log("All orders have been written!");
});

writeStream.on("error",(error)=>{
              console.log("Error",error.message);
});
