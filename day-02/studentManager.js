const fs= require("fs");
const path = require("path");

//Build the file path
const filePath = path.join(__dirname,"student.txt");

//student information
const student = `
      Name:Abel
      Age: 22
      Department : Information Technology `;


//save student information

fs.writeFile(filePath,student,"utf8",(error)=> {
              if(error) {
                            console.log("Write error:", error.message);
                            return;
              }
              console.log("Student saved successfully!");

              //Add another student
              const newStudent = `
              Name:Sara
              Age:21
              Department:Computer science `;

              fs.appendFile(filePath,newStudent,"utf8", (error)=>{
                            if(error){
                                          console.log("Append error:", error.message);
                             return;
                            }
                            console.log("New student added!");

              //Read all student records
              fs.readFile(filePath,"utf8",(error,data)=>{
                            if(error){
                                          console.log("Read error:" , error.message);
                                          return;
                            }
                            console.log("=== STUDENT RECORDS ====");
                            console.log(data)
              });
       });
});
