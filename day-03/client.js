const http = require("http");

//student information
const student = {
              name:"Abel",
              department:"Information Technology"
};

//Convert object into JSON text
const data = JSON.stringify(student);
//configure the request
const options = {
              hostname:"localhost",
              port:3000,
              path:"/students",
              method:"POST",
              Headers: {
                            "Content-Type":"application/json",
                            "Content-Length":
              Buffer.byteLength(data)
              }
};
//Send request
const req = http.request(options,(res)=>{
              let responseData = "";

              res.on("data", (chunk)=>{
                            responseData +=chunk;
              });
              res.on("end",()=>{
                            console.log("Server response:");
                            console.log("responseData");
              });

});
//Handle request errors
req.on("error", (error)=>{
 console.log("Error:", error.message);
});

//send students information
req.write(data);
req.end();
