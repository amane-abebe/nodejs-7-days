const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname,"message.txt");

console.log("1.Starting...");

const data = fs.readFileSync(filePath,"utf8");
console.log("2.File content:",data);
console.log("3.Finished")