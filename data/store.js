
let products = [
  { id: 1, name: "Laptop", price: 50000, stock: 10, categoryId: 1 },
  { id: 2, name: "Mobile", price: 8000, stock: 5, categoryId: 1 },
  {id: 3, name: "Books",  price: 1280, stock:8, categoryId: 3 },
  {id: 4, name: "shirts", price:700, stock:12, categoryId: 2}

];

let categories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Clothing" },
  {id: 3, name: "Books" }
];

let orders = [
  {
    id: 1, productId: 1, quantity: 2, totalPrice: 100000
  }, 
  {
    id: 2, productId: 2, quantity: 1, totalPrice: 20000
  }
];

module.exports = { products, categories, orders };
