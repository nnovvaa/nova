
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "nova_secret";

let users = [];
let products = [
 {id:1,name:"iPhone 15",price:1999,stock:5},
 {id:2,name:"Samsung S24",price:1699,stock:7}
];
let orders = [];

app.post('/api/register',(req,res)=>{
 users.push(req.body);
 res.json({success:true});
});

app.post('/api/login',(req,res)=>{
 const user = users.find(u=>u.email===req.body.email);
 if(!user) return res.status(401).json({msg:"Tapılmadı"});
 const token = jwt.sign(user,SECRET);
 res.json({token});
});

app.get('/api/products',(req,res)=>res.json(products));

app.post('/api/order',(req,res)=>{
 orders.push(req.body);
 res.json({success:true});
});

app.listen(4000,()=>console.log("Backend running on 4000"));
