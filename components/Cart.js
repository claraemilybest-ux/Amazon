import Product from './Product';
class Cart {
    constructor(){
        const savedCartItems = localStorage.getItem(`shopping-cart`);
        this.cartItems = savedCartItems ? JSON.parse(savedCartItems).map((product) => new Product(product.image, product.name, product.review, product.price, product.quantity)) : [];
    }
    get total(){

    }
    addItem(product){
        this.cartItems.push(product);
        console.log(this.cartItems);
        this.updateCart();
    }
    removeItem(product) {
        this.cartItems = this.cartItems.filter((item) => item !== product);
        this.updateCart();
    }
    getItems() {
        return this.cartItems;
    }
    updateCart() {
        localStorage.setItem(`shopping-cart`, JSON.stringify(this.cartItems));
        const cartCountDisplay = document.querySelector('#cart-count');
        cartCountDisplay.innerHTML = `${this.cartItems.length}`;
        return this.cartItems.length;
    }
    
}

const cart = new Cart();
export default cart;