document.addEventListener("DOMContentLoaded", function () {

    // flowers on shop and their data
    const products = [
        { name: "Blue Peony", price: 50, qtyId: "qty-blue-peony", btnId: "add-blue-peony" },
        { name: "Carnation Various", price: 60, qtyId: "qty-carnation-various", btnId: "add-carnation-various" },
        { name: "Carnations", price: 25, qtyId: "qty-carnations", btnId: "add-carnations" },
        { name: "Flower Bouquet", price: 29, qtyId: "qty-flower-bouquet", btnId: "add-flower-bouquet" },
        { name: "Pink Peony", price: 30, qtyId: "qty-pink-peony", btnId: "add-pink-peony" },
        { name: "Red Roses", price: 75, qtyId: "qty-red-roses", btnId: "add-red-roses" },
        { name: "Rose Assortment", price: 35, qtyId: "qty-rose-assortment", btnId: "add-rose-assortment" },
        { name: "Rustic Assortments", price: 45, qtyId: "qty-rustic-assortments", btnId: "add-rustic-assortments" },
        { name: "Small Assortment", price: 25, qtyId: "qty-small-assortment", btnId: "add-small-assortment" },
        { name: "Sunflower Bouquet", price: 35, qtyId: "qty-sunflower-bouquet", btnId: "add-sunflower-bouquet" },
        { name: "Tulips Assortment", price: 45, qtyId: "qty-tulips-assortment", btnId: "add-tulips-assortment" },
        { name: "Yellow Gerbera", price: 25, qtyId: "qty-yellow-gerbera", btnId: "add-yellow-gerbera" }
    ];

    // add to cart button
    products.forEach(function (product) {
        let button = document.getElementById(product.btnId);
        let input = document.getElementById(product.qtyId);

        if (button && input) {
            button.addEventListener("click", function () {
                let quantity = parseInt(input.value);
                if (isNaN(quantity) || quantity < 1) {
                    alert("Enter a valid quantity.");
                    return;
                }

                let cart = JSON.parse(localStorage.getItem("cart")) || [];

                // checks if its existing on cart page
                let found = false;
                for (let i = 0; i < cart.length; i++) {
                    if (cart[i].name === product.name) {
                        cart[i].quantity += quantity;
                        found = true;
                        break;
                    }
                }

                // add item
                if (!found) {
                    cart.push({
                        name: product.name,
                        price: product.price,
                        quantity: quantity
                    });
                }

                localStorage.setItem("cart", JSON.stringify(cart));
                alert(quantity + " " + product.name + "(s) added to cart!");
            });
        }
    });

    // this is cart page
    if (document.getElementById("cart-container")) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let cartItemsDiv = document.getElementById("cart-items");
        let cartTotal = document.getElementById("cart-total");

        if (cart.length === 0) {
            cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
        } else {
            let total = 0;

            cart.forEach(function (item) {
                let itemTotal = item.price * item.quantity;
                total += itemTotal;

                let itemElement = document.createElement("div");
                itemElement.innerHTML = item.quantity + " x " + item.name + " - $" + itemTotal.toFixed(2);
                cartItemsDiv.appendChild(itemElement);
            });
            
            cartTotal.innerHTML =  "<br><br>" + "Total: $" + total.toFixed(2);
        }

        // clear cart button
        const clearBtn = document.getElementById("clear-cart");
        if (clearBtn) {
            clearBtn.addEventListener("click", function () {
                localStorage.removeItem("cart");
                cartItemsDiv.innerHTML = "<p>Your shopping cart is empty.</p>";
                cartTotal.innerText = "";
                alert("Your shopping cart has been cleared.");
            });
        }
    }
});
