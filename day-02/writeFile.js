const fs = require("fs");

const studentInfo = `
    Name:Abel
    Age:22
    age 2555
    Department: Information Technology
    University: Bahir Dar University  uuuu`;

    fs.writeFile("newStudent.txt",studentInfo,"utf8", (error)=> {
              if(error){
                            console.log("Error writing file:", error.message);
              
              return;
    }
     console.log("Student information saved successfully");

   } );
   const newStudent1= "\nAbel - present";
   const newStudent2 = "\nsara - present";

   fs.appendFile("attendance.txt",newStudent1, "utf8",(error) => {
              if (error) {
                            console.log("Error:", error.message);
                            return;
              }
              console.log("New attendance added!");
   });