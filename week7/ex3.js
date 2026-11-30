const PRODUCTS = [
  { id: 1, name: "Apple", price: 2.5 },
  { id: 2, name: "Banana", price: 1.5 },
  { id: 3, name: "Orange", price: 3 },
  { id: 4, name: "Rice", price: 1.5 },
  { id: 5, name: "Chocolate", price: 3 },
];

const SHOPPING_CART = [
  { id: 1, quantity: 2 },
  { id: 3, quantity: 1 },
];

function getCartTotalAmount(){
    let total = 0;

    SHOPPING_CART.forEach(item=> {
        const product = PRODUCTS.find(p=>p.id === item.id);

        if(product){
            total += product.price * item.quantity;
        }
    } );
    return total;
}
function addProductToCart(productId) {
    const item = SHOPPING_CART.find(p => p.id === productId);

    if (item) {
        item.quantity++;
    } else {
        SHOPPING_CART.push({
            id: productId,
            quantity: 1
        });
    }
}
function removeProductFromCart(productId) {
    const itemIndex = SHOPPING_CART.findIndex(p => p.id === productId);

    if (itemIndex !== -1) {
        if (SHOPPING_CART[itemIndex].quantity >= 2) {
            SHOPPING_CART[itemIndex].quantity--;
        } else {
            SHOPPING_CART.splice(itemIndex, 1);
        }
    }
}


console.log("Total:  ",getCartTotalAmount());
addProductToCart(1); console.log("Add product: ",SHOPPING_CART);
removeProductFromCart(3); console.log("Remove product: ", SHOPPING_CART);
console.log("2nd Total: ", getCartTotalAmount());