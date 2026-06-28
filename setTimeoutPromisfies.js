function setTimeOutPromisified(duration)
{
    return new Promise((resolve,reject)=>
    {
        if(typeof duration !=='number'|| duration< 0)
        {
            reject("Not number");
        }
        else{
            setTimeout(resolve,duration);
        }
    }
    )
}

function errorcallback()
{
    console.log("error");
}
function successcallback()
{
    console.log("success");
}

setTimeOutPromisified(1000).then(successcallback).catch(errorcallback);