// const check=new Map();

// check.set("name","Shreyash");
// check.set("age",22);
// console.log(check.get("name"));

function random(resolve)
{
    resolve();

}
let p=new Promise(random);

function callback()
{
    console.log("Promise Succeeded");
}
p.then(callback);

// const add=(a,b)=>
// {
//     let 
//     return a+b
// }