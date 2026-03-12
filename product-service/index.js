const express = require("express");
const app = express();
const PORT = 5001;

app.use(express.json());

let products = [
 { id:1, name:"Laptop", price:50000, stock:10 },
 { id:2, name:"Mobile", price:8000, stock:5 }
];

// GET all products
app.get("/products",(req,res)=>{
 res.json(products);
});

// GET product by id
app.get("/products/:id",(req,res)=>{
 const product = products.find(p=>p.id==req.params.id);

 if(!product){
   return res.status(404).json({message:"Product not found"});
 }

 res.json(product);
});

// UPDATE stock
app.put("/products/:id",(req,res)=>{
 const product = products.find(p=>p.id==req.params.id);

 if(!product){
  return res.status(404).json({message:"Product not found"});
 }

 product.stock = req.body.stock;

 res.json(product);
});

app.listen(PORT,()=>{
 console.log(`Product Service running on ${PORT}`);
});