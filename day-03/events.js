
/*
const EventEmitter = require("events");

//Create an event emitter
const myEmitter = new EventEmitter();

//listen for an event 
myEmitter.on("order", ()=>{
              console.log("Your coffee order is received!");

});

//Trigger the event
myEmitter.emit("order");


const studentRegistered = new EventEmitter();

studentRegistered.on("studentRegistered", ()=>{
              console.log("New student registered successfully!");
});

studentRegistered.emit("studentRegistered");

//passing data through events

studentEmitter.on("studentRegistered",(student)=>{
              console.log("New student registered!");
              console.log("Name:",student.name);
              console.log("Department:",student.department);

});

studentEmitter.emit("studentRegistered",{
              name:"Abel",
              department:"Information Technology"
} );

studentEmitter.emit("studentRegistered",{
              name:"Sara",
              department:"Computer Science"
} );
myEmitter.once("welcome" , () => {
 console.log("welcome to our application!");
});

myEmitter.emit("welcome");
myEmitter.emit("welcome");
myEmitter.emit("welcome");


const EventEmitter = require ("events");
const myEmitter = new EventEmitter();

function sayHello(){
              console.log("Hello!");
}

//Register listener
myEmitter.on("greet",sayHello);
//Trigger event
myEmitter.emit("greet");
//Remove listener
myEmitter.off("greet",sayHello);
//Trigger again
myEmitter.emit("greet");
*/
const EventEmitter = require("events");
const payment = new EventEmitter();

payment.once("received", () =>{
              console.log("Payment received successfully!");
});


payment.emit("received");
payment.emit("received");
payment.emit("received");
