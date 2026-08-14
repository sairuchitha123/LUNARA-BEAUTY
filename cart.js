document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       CART STORAGE
    ========================= */

    let cart = JSON.parse(localStorage.getItem("lunaraCart")) || [];


    /* =========================
       SAVE CART
    ========================= */

    function saveCart() {
        localStorage.setItem("lunaraCart", JSON.stringify(cart));
    }


    /* =========================
       UPDATE CART COUNT
    ========================= */

    function updateCartCount() {

        const cartCount = document.getElementById("navCartCount");

        if (!cartCount) return;

        let totalItems = 0;

        cart.forEach(function (product) {
            totalItems += product.quantity;
        });

        cartCount.textContent =
            totalItems > 0 ? "(" + totalItems + ")" : "";
    }


    /* =========================
       POPUP MESSAGE
    ========================= */

    function showPopup(productName) {

        let popup = document.getElementById("cartPopup");

        if (!popup) {

            popup = document.createElement("div");

            popup.id = "cartPopup";

            popup.innerHTML =
                "✓ " + productName + " added to cart!";

            document.body.appendChild(popup);
        }

        popup.textContent =
            "✓ " + productName + " added to cart!";

        popup.classList.add("show");

        setTimeout(function () {
            popup.classList.remove("show");
        }, 2000);
    }


    /* =========================
       ADD TO CART
    ========================= */

    document.querySelectorAll(".product-btn").forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            /* Find product card */

            const card =
                button.closest(".product-card");

            if (!card) {
                console.log("Product card not found");
                return;
            }


            /* Product name */

            const nameElement =
                card.querySelector("h3");

            const productName =
                nameElement
                    ? nameElement.textContent.trim()
                    : "Beauty Product";


            /* Product price */

            const priceElement =
                card.querySelector("strong");

            let price = 0;

            if (priceElement) {

                price =
                    parseFloat(
                        priceElement.textContent
                            .replace("₹", "")
                            .replace(/,/g, "")
                            .trim()
                    ) || 0;
            }


            /* Product image */

            const imageElement =
                card.querySelector("img");

            const image =
                imageElement
                    ? imageElement.src
                    : "";


            /* Check existing product */

            const existingProduct =
                cart.find(function (product) {

                    return product.name === productName;

                });


            if (existingProduct) {

                existingProduct.quantity++;

            } else {

                cart.push({

                    name: productName,

                    price: price,

                    image: image,

                    quantity: 1

                });
            }


            /* Save */

            saveCart();


            /* Update cart number */

            updateCartCount();


            /* Show popup */

            showPopup(productName);


            /* Button change */

            const oldText =
                button.textContent;

            button.textContent =
                "✓ Added to Cart";

            setTimeout(function () {

                button.textContent =
                    oldText;

            }, 1200);

        });

    });


    /* =========================
       CART PAGE
    ========================= */

    const cartItems =
        document.getElementById("cartItems");

    if (cartItems) {

        displayCart();

    }


    function displayCart() {

        cartItems.innerHTML = "";


        /* EMPTY CART */

        if (cart.length === 0) {

            cartItems.innerHTML = `

                <div class="empty-cart">

                    <div style="font-size:50px;">
                        🛍️
                    </div>

                    <h3>Your Cart is Empty</h3>

                    <p>
                        Add your favourite products
                        to your Lunara Beauty cart.
                    </p>

                    <a href="shop.html">
                        Continue Shopping
                    </a>

                </div>

            `;

            updateTotal();

            return;
        }


        /* PRODUCTS */

        cart.forEach(function (product, index) {

            const item =
                document.createElement("div");

            item.className =
                "cart-item";


            item.innerHTML = `

                <div class="cart-item-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div>

                    <h3 class="cart-item-name">
                        ${product.name}
                    </h3>

                    <p class="cart-item-price">
                        ₹${product.price}
                    </p>


                    <div class="quantity-control">

                        <button
                            class="minus-btn"
                            data-index="${index}">
                            −
                        </button>

                        <span>
                            ${product.quantity}
                        </span>

                        <button
                            class="plus-btn"
                            data-index="${index}">
                            +
                        </button>

                    </div>

                </div>


                <div class="cart-item-right">

                    <div class="cart-item-total">

                        ₹${product.price *
                            product.quantity}

                    </div>

                    <button
                        class="remove-item"
                        data-index="${index}">

                        Remove

                    </button>

                </div>

            `;


            cartItems.appendChild(item);

        });


        addCartButtons();

        updateTotal();

    }


    /* =========================
       QUANTITY + REMOVE
    ========================= */

    function addCartButtons() {


        /* PLUS */

        document
            .querySelectorAll(".plus-btn")
            .forEach(function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const index =
                            Number(
                                button.dataset.index
                            );

                        cart[index].quantity++;

                        saveCart();

                        displayCart();

                        updateCartCount();

                    }
                );

            });


        /* MINUS */

        document
            .querySelectorAll(".minus-btn")
            .forEach(function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const index =
                            Number(
                                button.dataset.index
                            );


                        if (
                            cart[index].quantity > 1
                        ) {

                            cart[index].quantity--;

                        } else {

                            cart.splice(index, 1);

                        }


                        saveCart();

                        displayCart();

                        updateCartCount();

                    }
                );

            });


        /* REMOVE */

        document
            .querySelectorAll(".remove-item")
            .forEach(function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const index =
                            Number(
                                button.dataset.index
                            );

                        cart.splice(index, 1);

                        saveCart();

                        displayCart();

                        updateCartCount();

                    }
                );

            });

    }


    /* =========================
       TOTAL
    ========================= */

    function updateTotal() {

        let total = 0;

        cart.forEach(function (product) {

            total +=
                product.price *
                product.quantity;

        });


        const totalElement =
            document.querySelector(
                ".summary-total strong"
            );


        if (totalElement) {

            totalElement.textContent =
                "₹" +
                total.toLocaleString("en-IN");

        }


        const subtotalElement =
            document.querySelector(
                ".summary-row:first-of-type span:last-child"
            );


        if (subtotalElement) {

            subtotalElement.textContent =
                "₹" +
                total.toLocaleString("en-IN");

        }

    }


    /* =========================
       POPUP CSS
    ========================= */

    const style =
        document.createElement("style");

    style.textContent = `

        #cartPopup {

            position: fixed;

            top: 90px;
            right: 25px;

            background: #806067;

            color: white;

            padding: 15px 22px;

            border-radius: 10px;

            font-family: Poppins, sans-serif;

            font-size: 14px;

            box-shadow:
                0 8px 25px
                rgba(0,0,0,0.18);

            z-index: 99999;

            opacity: 0;

            transform: translateY(-15px);

            pointer-events: none;

            transition:
                all 0.3s ease;
        }


        #cartPopup.show {

            opacity: 1;

            transform: translateY(0);

        }


        @media (max-width: 600px) {

            #cartPopup {

                left: 15px;

                right: 15px;

                text-align: center;

            }

        }

    `;

    document.head.appendChild(style);


    /* =========================
       INITIAL UPDATE
    ========================= */

    updateCartCount();

});