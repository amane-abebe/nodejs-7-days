
function introduceStudent(student){
              return `name : ${student.name}
              age: ${student.age}
              department: ${student.department}`
}

module.exports = {introduceStudent,
              introduceCourse};

function introduceCourse(course){
              return `name: ${course.name}
              duration:${course.duration}
              instructor: ${course.instructor}`
};

