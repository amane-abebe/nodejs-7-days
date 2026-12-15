const { getStudents, addStudent,findStudent, updateStudent, deleteStudent } = require("./students");

async function main() {
             const command = process.argv[2];

             if (command === "add"){
              const id = process.argv[3];
              const name = process.argv[4];
              const age = process.argv[5];

               if(!id || !name || !age){
                            console.log("Please provide ID,name and age.");

                            return;
               }
               await addStudent(id,name,age);
             }else if(command === "list"){
              const students = await getStudents();
              console.log("All Students:");
              console.log(students);
             }
             else if (command ==="search"){
              const id = process.argv[3];

              const student = await findStudent(id);

              if (!student){
                            console.log("Student not found!");
             }
             
             else {
              console.log("Student found:");
              console.log(student);
             }
        }else if(command === "update"){
              const id = process.argv[3];
              const newAge = process.argv[4];

              if(!id || !newAge){
                            console.log("Please provide student ID and new age.");
                            return;
              }

              const student = await updateStudent(id,newAge);

              if(!student){
                            console.log("Student not found!")
              }else{
                            console.log("Student updated successfully!");
                            console.log(student);
              }
        }else if(command === "delete"){
              const id = process.argv[3];

              if (!id){
                            console.log("Please provide student ID.");
                            return;
              }
              const student = await deleteStudent(id);

              if(!student){
                            console.log("Student not found!");
              }else{
                            console.log("Student deleted successfully!");
                            console.log(student);
              }
        }
 }
 main().catch(error => {
              console.log("Error:", error.message);
 });

