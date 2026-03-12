const express = require("express");
const app = express();
const PORT = 5002;

app.use(express.json());

let categories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Clothing" },
  { id: 3, name: "Books" }
];

app.get("/categories",(req,res)=>{
 res.json(categories);
});

app.post("/categories",(req,res)=>{

 const {name} = req.body;

 const category = {
  id: categories.length+1,
  name
 };

 categories.push(category);

 res.status(201).json(category);

});

app.listen(PORT,()=>{
 console.log(`Category Service running on ${PORT}`);
});