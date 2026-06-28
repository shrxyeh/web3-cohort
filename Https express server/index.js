const express = require('express');
const app = express();
const users=[{
    name:"shreyash",
    kidney:
    {
        healthy:false
    }
}];

app.get("/",function(req,res)
    {
        const shreyashKidneys=users[0].kidney;
        const numberofKidneys=shreyashKidneys.length;
        let numberOfHealthyKidneys=0;
        for(let i=0;i<shreyashKidneys.length;i++)
        {
            if(shreyashKidneys[i])
            {
                numberOfHealthyKidneys++;
            
            }

        }

    })
app.listen(3000);
