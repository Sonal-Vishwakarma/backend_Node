// const http = require('http');

// http.createServer((req, resp)=>{
//     resp.writeHead(200, {'Content-Type': 'text/html'});
//     console.log(req);

//     if(req.url == "/"){
//         resp.write(`
//         <form action="/submit" method="POST">
//         <input type="text" name="name" placeholder="Enter your name">
//         <input type="email" name="email" placeholder="Enter your email">
//         <button type="submit">Submit</button>
//         </form>`);
//     }
//     else if(req.url == "/submit"){
//         resp.write("Form submitted successfully!");
//     }

//     resp.end();
// }).listen(3200);

// const http = require('http');
// const fs = require('fs');

// http.createServer((req, resp)=>{
//    fs.readFile('html/form.html', 'utf-8',(error, data)=>{

//     if(error){
//         resp.writeHead(200, {'Content-Type': 'text/html'});
//         resp.end("Internal Server Error");
//         return;
//     }
//          resp.writeHead(200, {'Content-Type': 'text/html'});
//     if(req.url == "/"){
//        resp.write(data);
//     }
//     else if(req.url == "/submit"){

//         resp.write("Form submitted successfully!");
//     }
//          resp.end();

//    })

// })
// .listen(3400);




// practice form handling in node js
// static file handling and form submission in node js
// const http = require("http");
// const fs = require("fs");
// const querystring = require("querystring");

// http
//   .createServer((req, resp) => {
//     fs.readFile("html/form.html", "utf-8", (error, data) => {
//       if (error) {
//         resp.writeHead(500, { "Content-Type": "text/html" });
//         resp.write("Internal Server Error");
//         resp.end();
//         return;
//       }

//       if (req.url == "/") {
//         resp.writeHead(200, { "Content-Type": "text/html" });
//         resp.write(data);
//         resp.end();
//       } else if (req.url == "/submit") {
//         let dataBody = [];
//         req.on("data", (chunk) => {
//           dataBody.push(chunk);
//         });
//         req.on("end", () => {
//           let rawData = Buffer.concat(dataBody).toString();
//           let readableData = querystring.parse(rawData);
//           console.log(readableData);

//           resp.write(`
//             <h1>Form Submitted Successfully!</h1>
//             <h2>User Data:</h2>
//             <p>Name: ${readableData.name}</p>
//             <p>Email: ${readableData.email}</p>
//         `);
//           resp.end();
//         });

//         // resp.write("<h1>Form submitted successfully!</h1>");
//       }
//     });
//   })
//   .listen(5600);



//Synchronous and asynchronous file create using the form submission in node js
const http = require("http");
const fs = require("fs");
const querystring = require("querystring");

http
  .createServer((req, resp) => {
    fs.readFile("html/form.html", "utf-8", (error, data) => {
      if (error) {
        resp.writeHead(500, { "Content-Type": "text/html" });
        resp.write("Internal Server Error");
        resp.end();
        return;
      }

      if (req.url == "/") {
        resp.writeHead(200, { "Content-Type": "text/html" });
        resp.write(data);
        resp.end();
      } else if (req.url == "/submit") {
        let dataBody = [];
        req.on("data", (chunk) => {
          dataBody.push(chunk);
        });
        req.on("end", () => {
          let rawData = Buffer.concat(dataBody).toString();
          let readableData = querystring.parse(rawData);
          let dataString = "My name is "+ readableData.name + "and my email is "+ readableData.email ;
           console.log(dataString);
           
          //synchronous file create
          //  fs.writeFileSync("text/" + readableData.name + ".txt", dataString);
          //  console.log("File created successfully!");

          //asynchronous file create
          fs.writeFile("text/" + readableData.email + ".txt", dataString , "utf-8", (err)=>{
            if(err){
              resp.end("Internal Server Error");
              return false;
            }else{
              console.log("File created successfully!");
            }
          })
          resp.write(`
            <h1>Form Submitted Successfully!</h1>`);
          resp.end();
        });

        // resp.write("<h1>Form submitted successfully!</h1>");
      }
    });
  })
  .listen(5600);
