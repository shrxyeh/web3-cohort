const users = [
  { name: 'John', age: 25, gender: 'male' },
  { name: 'Alice', age: 17, gender: 'female' },
  { name: 'Mike', age: 19, gender: 'male' },
  { name: 'Sophia', age: 22, gender: 'female' },
  { name: 'Tom', age: 16, gender: 'male' }
];
// function input_array(arr)
// {
//     return arr.filter(user=>user.age>18 && user.gender=="male");
// }
// let ans=input_array(users);
// console.log(ans);

// function input_Array(arr)
// {
//   let arr2 = [];
//   for (let i = 0; i < arr.length; i++) 
//   {
//     if(arr[i].age>=18 && arr[i].gender==="male")
//     {
//       arr2.push(arr[i]);
//     }
//   }
//   return arr2;
// }

// console.log(input_Array(users));

console.log("Hello World");

function timeout()
{
  console.log("Timeout");
}

setTimeout(timeout, 15000);

console.log("End of program");