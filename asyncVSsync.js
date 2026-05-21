// Synchronous code

// console.log("apple1");
// console.log("apple2");
// console.log("apple3");


// Asynchronous code

// console.log("apple1");
// setTimeout(()=>{
//     console.log("apple2");
// },2000);
// //promise
// console.log("apple3");

// let a =20;
// let b =0;
// setTimeout(()=>{
//   b=100;
//   console.log(a+b);
// },2000);

// console.log(a+b);

//async file read
// const fs = require("fs");
// fs.readFile("text/Sonal Vishwakarma.txt" , "utf-8" , (error, data)=>{
//     if(error){
//         return false;
//     }
//     console.log(data);
// })
// console.log("end script");

//synchronous file read

const fs = require("fs");
const data = fs.readFileSync("text/Sonal Vishwakarma.txt" , "utf-8");
console.log(data);
console.log("end script");