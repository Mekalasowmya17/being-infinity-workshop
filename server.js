const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));
var users=[
    {
        "id":1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png",
    }
    ,
    {
        "id":2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png", 
    },
    {
        "id":3,
        "name": "Taylor Swift",
        "gender": "Female",
        "image": "taylor.jpg", 
    }

]
    var nextId=3;
    function findIndex(id)
    {
        for (var i=0;i<users.length;i++)
        {
            if(users[i].id===id)
                {
                   return i;
                } 
        }
        return -1;
    }
     app.get("/api/users/randomuser",function(req,res)
{
    if(users.length===0)
    {
        return res.status(404).json({
            "message":"No users Available"
        })

    }
    var randindex=Math.floor(Math.random()*users.length);
    return res.json(users[randindex])
})
    
    app.get("/api/users",function(req,res)
    {
        return res.status(200).json(users);
    })
   
    app.get("/api/users/:id",function(req,res){
        var id=Number(req.params.id);
        var index=findIndex(id);
        if(index===-1)
        {
          return  res.status(404).json({
            "message":"User not found with id:"+id
           });
        }
        return res.json(users[index]);
    })
    

    app.post("/api/users",function(req,res)
{
    if(!req.body.name || !req.body.gender)
    {
 return res.status(400).json(
        {
            "message":"Name and Gender are madatory to create a new user"
        });
    }
    var newuser={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image,
    }
    users.push(newuser);
    return res.status(201).json({
        "message":"New User is Created",
        "createdUser":newuser

    });
   
})
app.patch("/api/users/:id",function(req,res)
{
     var id=Number(req.params.id);
        var index=findIndex(id);
        if(index===-1)
        {
          return  res.status(404).json({
            "message":"User not found with id:"+id
           });
        }
        if(req.body.name)
        {
 users[index].name=req.body.name;
        }
        if(req.body.gender)
        {
users[index].gender=req.body.gender;
        }
        if(req.body.image)
        {
            users[index].image=req.body.image;

        }
        return res.status(201).json({
            "message":"User has been Updated Successfully",
            "updateduser":users[index]
        })
      
       
    });
    app.delete("/api/users/:id",function(req,res)
{
   var id=Number(req.params.id);
   var index=findIndex(id);
   if(index===-1)
   {
    return res.status(404).json(
        {
            "message":"User not found"

        }
        
    );

   }
   delete users[index];
   return res.status(200).json({
    "messgae":"Deleted Successfully"
   });
})



    

app.listen(port,function()
{
    console.log("server is running on : http://localhost:",port)

})
