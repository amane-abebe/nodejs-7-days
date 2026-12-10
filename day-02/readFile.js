const fs = require("fs");
/*
//Read message.txt
try { 
const message = fs.readFileSync("message.txt", "utf8");
console.log(message);

}catch (error){
   console.log("Message file error:", error.message );
}

//Read student.txt 
try { 

const student = fs.readFileSync("student.txt", "utf8");

console.log("Student file error:", student);

}catch (error){
   console.log("Student file error:", error.message );
}
*/
console.log("1. Starting file reading...");

fs.readFile("student.txt", "utf8",(error,data)=>{
   if(error){
      console.log("Error:",error.message);
      return;
   }
   console.log("3.student information:");
   console.log(data);
})

console.log("2.This runs while the file is being read.");
