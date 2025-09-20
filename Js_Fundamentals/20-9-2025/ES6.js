let products = [
  { id: 1, name: "Laptop", price: 60000, category: "Electronics" },
  { id: 2, name: "Shoes", price: 2000, category: "Fashion" },
  { id: 3, name: "Phone", price: 40000, category: "Electronics" }
];

let [first,second] = [...products]
console.log(first)
console.log(second)

function addProduct(name="Tab",price=8000,category="Electronics"){
  let newId = products[products.length-1]?.id+1
  let newProduct = {name,price,category,id:newId}
  products = [...products,newProduct]
  return products
}
addProduct() 
addProduct("Bike",40000,"Vehicles")
console.log(products)

function getProductsByCategory(...names){
  return products.filter((product)=>names.includes(product.category))
}
console.log(getProductsByCategory("Electronics"))

for(let product of products){
  console.log(`Product: ${product.name} | Price: ${product.price} | Category: ${product.category}`)
}