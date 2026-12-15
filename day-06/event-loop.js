console.log("First");
setTimeout(()=>{
              console.log("Second");
},0);

Promise.resolve().then(()=>{
              console.log("Third");
});

console.log("Fourth");

console.log(Process.env.USER);
console.log(process.env.Home);