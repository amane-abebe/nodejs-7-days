const calculator = require("./calculator");
const {introduceStudent,introduceCourse}= require("./student");


console.log("Addition:", calculator.add(10,5));
console.log("subtraction:", calculator.subtraction(10,5));
console.log("Multiplication:",calculator.multiply(10,5));
console.log("Division:",calculator.divide(10,5));

const student1= { 
  name : "abel",
  age : 22,
  department : "Computer science"
};
const student2= { 
  name : "Sara",
  age : 23,
  department : "Information Technology"
};
console.log(introduceStudent(student1));
console.log(introduceStudent(student2));

const course1 = {
              name:"Backend Development",
              duration: "12 weeks",
              instructor: "BeXpert"
};
console.log(introduceCourse(course1));