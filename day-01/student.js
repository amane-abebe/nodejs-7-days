console.log("===== STUDENT INFORMATION ====");
const student  = {
 name : process.argv[2],
 age : Number(process.argv[3]),
 department : process.argv[4],
};

function introduce(student){
              return `Name : ${student.name} 
               Age :  ${student.age} 
               Department: ${student.department}   `; 
}

console.log(introduce(student));

console.log("Application mode");

process.env.NODE_ENV