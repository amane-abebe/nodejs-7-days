const http = require("http");

const server = http.createServer((req,res)=>{
              //send a response

              if(req.url==="/"){  
              res.writeHead(200,{
                            "Content-Type": "text/plain"
              });
              res.end("Welcome to my  server!");

             }else if (req.url==="/about"){
              res.writeHead(200,{
                            "Content-Type": "text/plain"
              });
              res.end("This is my first node.js application!");
             }else if (req.url==="/students"){
              res.writeHead(200,{
                            "Content-Type": "text/plain"
              });
              res.end("Abel and Sara are registered students!");

             }else{
               
              res.writeHead(404,{
                            "Content-Type": "text/plain"
              });
              res.end("404 - Page not found!");
             }
});
server.listen(3000,()=>{
              console.log("Server running on port 3000");
})
