import Product from "../components/Product";
import cart from "../components/Cart";
import Header from "../components/Header";
const header = new Header();
header.render();
cart.updateCart();
cart.getTotal();
cart.getItems();
cart.render();