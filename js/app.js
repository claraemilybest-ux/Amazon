import Product from "../components/Product";
import cart from "../components/Cart";
import Header from "../components/Header";
const header = new Header();
header.render();
cart.updateCart();



const productContainer = document.getElementById("product-container");

const product1 = new Product('./images/amazon-reference.png',"Laptop", "a laptop wow", 199.99, 1);
product1.render(productContainer);
console.log(product1);
const product2 = new Product('./images/amazon-reference.png',"Apple", "a laptop boo", 4.99, 1);
product2.render(productContainer);
console.log(product2);
const product3 = new Product('./images/amazon-reference.png',"Ring", "a laptop cool", 1999.99, 1);
product3.render(productContainer);
console.log(product3);
const product4 = new Product('./images/amazon-reference.png',"Stickers", "a laptop maybe", 5.99, 1);
product4.render(productContainer);
console.log(product4);
const product5 = new Product('./images/amazon-reference.png',"Cake", "a laptop baaadd", 19.99, 1);
product5.render(productContainer);
console.log(product5);
