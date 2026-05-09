const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let appointments = [];
let id = 1;

/* REGISTER */
app.post("/register",(req,res)=>{
    users.push(req.body);
    res.json({message:"ok"});
});

/* LOGIN */
app.post("/login",(req,res)=>{
    const user = users.find(u =>
        u.email === req.body.email &&
        u.password === req.body.password
    );

    if(user){
        res.json({
            success:true,
            user:{
                name:user.name,
                email:user.email
            }
        });
    } else {
        res.json({success:false});
    }
});

/* APPOINTMENT */
app.post("/appointment",(req,res)=>{
    appointments.push({id:id++, ...req.body});
    res.json({success:true});
});

/* GET */
app.get("/appointments",(req,res)=>{
    res.json({appointments});
});

/* DELETE */
app.delete("/appointment/:id",(req,res)=>{
    appointments = appointments.filter(a=>a.id != req.params.id);
    res.json({message:"deleted"});
});

/* UPDATE */
app.put("/appointment/:id",(req,res)=>{
    let appt = appointments.find(a=>a.id == req.params.id);
    if(appt){
        Object.assign(appt, req.body);
    }
    res.json({message:"updated"});
});

app.listen(5000,()=>console.log("Server running"));