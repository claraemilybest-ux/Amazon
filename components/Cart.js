import Product from './Product';
class Cart {
    constructor(){
        const savedCartItems = localStorage.getItem(`shopping-cart`);
        this.cartItems = savedCartItems ? JSON.parse(savedCartItems).map((product) => new Product(product.image, product.name, product.review, product.price, product.quantity)) : [];
    }
    render(){
        const cartContainer = document.getElementById('cart-container');
        cartContainer.classList.add('flex', 'gap-4');
        cartContainer.innerHTML = `
        <div id="cart-items" class="w-2/3 grid grid-cols-1 md:grid-cols-2 gap-3">
            
            <!-- Cart items will be dynamically added here -->
        </div>
        <div id="checkout-container" class="w-1/3 shadow shadow-gray-500 rounded p-2 grid grid-cols-2 h-fit"></div>
        `;
        
        for (let item of this.cartItems){
            const cartItemsDiv = document.createElement('div');
            cartItemsDiv.classList.add('shadow', 'shadow-gray-500', 'rounded', 'p-2');
            cartItemsDiv.innerHTML = `
            <img src="${item.image}" class="w-fit">
            <h2>${item.name}</h2>
            <p>${item.review}</p>
            <strong>$${item.price}</strong>
            <div>
                <span>Quantity: ${item.quantity}</span>
                <button class="bg-red-400 hover:bg-red-500 text-black font-semibold px-4 py-2 rounded-md mt-2" id="remove-from-cart-btn">Remove from Cart</button>
            </div>
            `;
            const removeFromCartBtn = cartItemsDiv.querySelector('#remove-from-cart-btn');
            removeFromCartBtn.addEventListener('click', () => {
                this.removeItem(item);
                cartItemsDiv.remove();
            });
            cartContainer.querySelector('#cart-items').appendChild(cartItemsDiv);
        }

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
        console.log(this.cartItems);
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