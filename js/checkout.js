import cart from "../components/Cart";
import Header from "../components/Header";
import Total from "../components/Total";
const header = new Header();
header.render();
const order = new Total();

cart.updateCart();
cart.getItems();
cart.render();
order.render();