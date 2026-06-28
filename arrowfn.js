class Person
{
    constructor(name)
    {
        this.name=name;
    }

    printArraowFunction()
    {
        setTimeout(()=>
        {
            console.log("Hello arrow function:"+ this.name);
        },2000)
    }

    printNaneFunction()
    {
        setTimeout(function()
    {
        console.log("function :"+ this.name);
    },1000)
    }
}

let check =new Person("Henry");
check.printArraowFunction();
check.printNaneFunction();