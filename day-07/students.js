
const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname,"students.json");

async function getStudents() {
              const data = await fs.readFile(filePath,"utf8");
              return JSON.parse(data);
              
}
async function saveStudents(students) {
              const data = JSON.stringify(students,null,2);
              await fs.writeFile(filePath,data,"utf8");
}
async function addStudent(id,name,age) {
              const students = await getStudents();

              const newStudent = {
                            id:id,
                            name: name,
                            age: Number(age)
              };

              students.push(newStudent);
              await saveStudents(students);
              console.log("student added successfully!");
}

async function findStudent(id) {
              const students = await getStudents();
              
              const student = students.find(student => student.id === id);

              if (!student){
                            return null;
              }
              return student;
              
}

async function updateStudent(id,newAge) {

              const students = await getStudents();
              
              const student = students.find(s => s.id === id);

              if (!student){
                       return null;     
              }
               student.age = Number(newAge);
               
               await saveStudents(students);
               return student;
}
async function deleteStudent(id) {
              const students = await getStudents();

              const student = students.find(s => s.id === id);

              if (!student){
                            return null;
              }
              const updateStudents = students.filter(s =>s.id !==id);
               await saveStudents(updateStudents);
               return student;
}

module.exports ={
              getStudents,
              saveStudents,
              addStudent,
              findStudent,
              updateStudent,
              deleteStudent
};