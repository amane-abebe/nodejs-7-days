require("dotenv").config();

const appName = process.env.APP_NAME || "My Application";


const portName = Number(process.env.PORT )||3000;
console.log("Application:", appName);
console.log("Port name is :", portName);

