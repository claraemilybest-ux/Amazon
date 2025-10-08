import cart from "../components/Cart";
class Total {
    constructor(){

    }
    render(){
        let total = 0;
        let itemCount = 0;
        for (let item of cart.cartItems){
            itemCount += parseInt(item.quantity);
            total += (item.price * 100) * item.quantity;
            
            console.log(itemCount);
            console.log(total);
        }
        total = Math.round(total) / 100;
        console.log(total);
        
        const itemsCost = total;
        
        const shippingCost = 4.99;
        
        const totalBeforeTax = Math.round(total * 100 + shippingCost * 100)/100;
        console.log(totalBeforeTax);

        const taxRate = 0.10;
        const estimatedTax = Math.round(totalBeforeTax * taxRate * 100)/100;
        console.log("estimatedTax");
        console.log(estimatedTax);
        total = (totalBeforeTax + estimatedTax);
        console.log("total");
        console.log(total);
        //Display Order Total 
        //total plus tax
        const checkoutContainer = document.querySelector('#checkout-container');
        console.log("checkout container");
        console.log(checkoutContainer);
        checkoutContainer.innerHTML = `
        <h1 class="text-lg font-bold col-span-2">Order Summary</h1>
            <!-- items (#) -->
                <p>Items (${itemCount}):</p>
                <p class="text-right">$${itemsCost}</p>
                <p>Shipping & Handling:</p>
                <p class="text-right">$${shippingCost}</p>
                <hr class="col-span-2 my-2 text-gray-300">
                <p>Total Before Tax:</p>
                <p class="text-right">$${totalBeforeTax}</p>
                <p>Estimated Tax (${taxRate*100}&percnt;):</p>
                <p class="text-right">$${estimatedTax}</p>
                <hr class="col-span-2 my-2 text-gray-300">
                <h2 class="text-red-800 text-lg font-bold">Order Total:</h2>
                <h2 class="text-red-800 text-right text-lg font-bold">$${total}</h2>
                <button id="order-placed" class="bg-yellow-400 rounded p-2 w-full hover:bg-yellow-500 col-span-2 my-2">Place Your Order</button>
        `;
        const orderPlacedBtn = document.getElementById('order-placed');
        orderPlacedBtn.addEventListener('click', () => {
            alert('Order placed successfully!');
            cart.cartItems = [];
            cart.updateCart();
            cart.render();
            this.render();
        });
    }
}
export default Total;