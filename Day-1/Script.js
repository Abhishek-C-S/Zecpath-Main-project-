
//varaible and constant declaration
var site ="ZECPATH";
let uservisits =1;
const year = 2026;
  
//data types
let user = "Guest";
let jobcount= 500;
let userloggedin = true;
//arrays and objects
const jobtypes=["IT","sales","maerketing","finance","engineering","part-time","healthcare","teaching","internship"];
const company ={
    name:"Zecpath",
    version:"1.0",
    currentusers:120
};


 //function and event handling
const button= document.getElementById("idbtn");
function greetuser(){
    alert("welcome to "+ site + " and find your career" )

}
 button.addEventListener("click",greetuser)

//arrays and objects rendering
 jobtypes.forEach(job=>{
    console.log(job);
    
 })

 
 console.log(company);
 
 