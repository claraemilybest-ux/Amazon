class Product {
    constructor(image, name, review, price, quantity){
        this.image = image;
        this.name = name;
        this.review = review;
        this.price = price;
        this.quantity = quantity;
    }
    render(parent) { 
        const product = document.createElement('div');
        product.classList.add('w-70', 'shadow', 'shadow-gray-500', 'rounded', 'p-2');
        product.innerHTML = `
        <img src="${this.image}" class="w-65 h-45">
        <h2>${this.name}</h2>
        <p>${this.review}</p>
        <strong>$${this.price}</strong>
        <div>
            <input type="number" id="quantity" name="quantity" min="1" max="10" value="1" class="border border-gray-300 rounded-md">
            <button class="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 rounded-md mt-2" id="add-to-cart-btn">Add to Cart</button>
        </div>
        `;
        const addToCartBtn = product.querySelector('#add-to-cart-btn');
        
        
        
        addToCartBtn.addEventListener('click', async () => {
            this.quantity = product.querySelector('#quantity').value;
            this.price = Math.round(this.price * 100 * this.quantity) / 100;
            console.log(`Added ${this.quantity} of ${this.name} to cart`);
            // Dynamically import the cart singleton to avoid circular import issues
            const { default: cart } = await import('./Cart');
            cart.addItem(this);
        });
        
        parent.appendChild(product);
        

    }
}
export default Product;