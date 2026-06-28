const fs=require('fs');

function print(err,data)
{
    if(err)
    {
        console.log("Error reading file:", err);
    }
    else
    {
        console.log("File contents:", data);
    }
}
const check=fs.readFileSync("a.txt","utf-8");//synchronous
console.log("File contents:", check);
fs.readFile("a.txt","utf-8",print);//asynchronous
fs.readFile("b.txt","utf-8",print);//asychronous
console.log("End of program");

const sum=(a,b)=>
{
    return a+b;
}
let result=sum(1,2);
console.log(result);