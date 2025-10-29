const express = require('express')

const app=express()



app.get('/bio',
    (req,res)=>{
        const resume={
            name:"Mandara",
            age:20,
            profession:"Software Developer"
        }
    res.json(resume)
});

app.get('/skills',
    (req,res)=>{
        const skills=["JavaScript","React","Node.js","Express"]
    res.send(skills)
});

app.get('/name',
    (req,res)=>{
        const Fname='Mandara'
    res.send(Fname)
});

//router parameter accessing
app.get('/user/:userid',(req,res)=>{
    const userId=req.params.userid;
    console.log(userId)
    res.send(200)
});

//query parameter accessing 
//http://localhost:3000/login?emailId=sumangala9@gmail.com&password=suma
app.post('/login',
    (req,res)=>{
        const title=req.body.title;
        const desc=req.body.desc;
        const producer=req.body.producer;
        const actor=req.body.actor;
    console.log(title)
    console.log(desc)       
    console.log(producer)
    console.log(actor)
    res.send(200)
}

)


//call back function which is executed by js
app.listen(3000,()=>{
    console.log("i have port 3000")
});