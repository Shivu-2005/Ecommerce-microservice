const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 5003;

app.use(express.json());

orders = [
  {
    id: 1,
    productId: 2,
    quantity: 3,
    totalPrice: 24000
  },
  {
    id: 2,
    productId: 1,
    quantity: 1,
    totalPrice: 50000
  }
];

// GET orders
app.get("/orders",(req,res)=>{
 res.json(orders);
});

// CREATE order
app.post("/orders", async (req,res)=>{

 const {productId, quantity} = req.body;

 try{

  // get product from product-service
  const response = await axios.get(`http://localhost:5001/products/${productId}`);

  const product = response.data;

  if(product.stock < quantity){
   return res.status(400).json({message:"Not enough stock"});
  }

  const totalPrice = product.price * quantity;

  const order = {
   id: orders.length+1,
   productId,
   quantity,
   totalPrice
  };

  orders.push(order);

  // reduce stock
  await axios.put(`http://localhost:5001/products/${productId}`,{
   stock: product.stock - quantity
  });

  res.status(201).json(order);

 }catch(error){

  res.status(500).json({
   message:"Product service error"
  });

 }

});

app.listen(PORT,()=>{
 console.log(`Order Service running on ${PORT}`);
});