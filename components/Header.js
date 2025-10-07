class Header{
    constructor(){

    }
    render(){
        const head = document.getElementById("header");
        head.innerHTML = `
        <div class="flex items-center space-x-4">
            <a href="/index.html"><img src="/images/amazon-logo.png" alt="Amazon Logo" class="h-8"></a>
        </div>
        <div class="flex items-center space-x-4 bg-white rounded-md">
            <input type="text" placeholder="Search" class="px-3 py-2 rounded-md w-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-400">
            <button class="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 rounded-md"><i class="fa-solid fa-magnifying-glass"></i></button>
            
        </div>
        <div class="relative">
            <a href="/checkout.html"><i class="fa-solid fa-cart-shopping fa-xl"></i></a>
        <span id="cart-count" class="absolute top-3 right-3.5 text-white bg-amber-400 text-sm font-bold px-1 rounded-full">0</span>
        </div>
        `;
        head.classList.add('bg-black', 'text-white', 'px-5', 'py-3', 'flex', 'items-center', 'justify-between', 'gap-2');
    }
}
export default Header;