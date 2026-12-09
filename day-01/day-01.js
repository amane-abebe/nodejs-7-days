const name = "Abel";
const age = 22;

function introduce(name,age){
              return `My name is ${name} and I am ${age} years old.`; 
}

console.log(introduce(name,age));

console.log("Node version " , process.version);
console.log("Operating System", process.platform);
console.log("Current directory",process.cwd());

//0923394978.

console.log(process.argv);

const names = process.argv[2];
const ages = Number(process.argv[3]);

function introduce(names,age){
               return `Hello ${names}, you are ${age} years old.`;
}

console.log(introduce(names,ages));

// exercise by my name and age
const namesA = process.argv[2];
const agesA = Number(process.argv[3]);

function introduce(names,age){
               return `Hello ${names}, you are ${age} years old.your age after 5 year will be
               ${age+5} .`;
}

console.log(introduce(names,ages));

console.log("Username:", process.env.USER);
console.log("Home directory :" , process.env.HOME);
console.log("Application mode:",process.env.NODE_ENV);