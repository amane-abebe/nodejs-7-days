
const http = require("http");

const server = http.createServer((req,res)=>{
              //send a response

              /*if(req.method==="GET" && req.url === "/students"){  
              res.writeHead(200,{
                            "Content-Type": "text/plain"
              });
              res.end("Here are all  registered students!");

             }else */ 
             if (req.method ==="POST" && req.url === "/students"){

              let body = "";
              //Receive incoming data
              req.on("data", (chunk)=>{
                            body += chunk;
              });

              //When all data arrives
              req.on("end",()=>{
                try { 
                            const student = JSON.parse(body);

                            console.log("New student:", student.name);
                            console.log("Department:", student.department);
              

              res.writeHead(201,{"Content-Type": "application/json"});
              res.end(JSON.stringify({
              message:"Student registered successfully!",
              student:student
               }));
              }catch(error){
                            res.writeHead(404,{"Content-Type":"application/json"});
                            res.end(JSON.stringify({error:"Invalid Json format"}));
              }
           });
              
             }else{
               
              res.writeHead(404);
              res.end("Route not found!");
             }
              });
              

server.listen(3000,()=>{
              console.log("Server running on port 3000");
});

/*

//Create a server
const server = http.createServer((req,res)=>{
              //send a response
              res.writeHead(200,{
                            "Content-Type": "text/plain"
              });
              res.end("Welcome to my first Node.js server!");

});

//start the server
server.listen(3000,()=>{
              console.log("Server running at http://localhost:3000");
})
//http://localhost:3000
*/