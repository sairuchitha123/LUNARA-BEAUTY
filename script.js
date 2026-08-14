// ======================================================
// LUNARA BEAUTY - MAIN JAVASCRIPT
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

    // ==================================================
    // ADD TO CART
    // ==================================================

    const cartButtons = document.querySelectorAll(".product-btn");

    cartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const productCard = button.closest(".product-card");

            if (!productCard) {
                return;
            }

            const nameElement = productCard.querySelector("h3");
            const priceElement = productCard.querySelector("strong");
            const imageElement = productCard.querySelector("img");

            const name = nameElement
                ? nameElement.textContent.trim()
                : "Beauty Product";

            const priceText = priceElement
                ? priceElement.textContent.trim()
                : "₹0";

            const image = imageElement
                ? imageElement.src
                : "";

            const price = parseInt(
                priceText.replace(/[^\d]/g, "")
            ) || 0;

            let cart = JSON.parse(
                localStorage.getItem("lunaraCart")
            ) || [];

            const existingProduct = cart.find(function (item) {
                return item.name === name;
            });

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }

            localStorage.setItem(
                "lunaraCart",
                JSON.stringify(cart)
            );

            updateCartCount();

            showToast(name + " added to cart!");

        });

    });


    // ==================================================
    // CONTACT FORM
    // ==================================================

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const name =
                    document.getElementById("name");

                const email =
                    document.getElementById("email");

                const message =
                    document.getElementById("message");

                if (
                    !name ||
                    !email ||
                    !message ||
                    name.value.trim() === "" ||
                    email.value.trim() === "" ||
                    message.value.trim() === ""
                ) {
                    showToast("Please fill all fields.");
                    return;
                }

                showToast(
                    "Thank you " +
                    name.value +
                    "! Your message has been submitted."
                );

                contactForm.reset();

            }
        );

    }


    // ==================================================
    // LOGIN FORM
    // ==================================================

    const loginForm =
        document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                showToast(
                    "Login successful! Welcome to Lunara Beauty."
                );

            }
        );

    }

// ==================================================
// FORGOT PASSWORD
// ==================================================

const forgotPassword =
    document.querySelector(".forgot-password");

if (forgotPassword) {

    forgotPassword.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            showToast(
                "Password reset link sent to your email!"
            );

        }
    );

}

    // ==================================================
// SIGNUP FORM
// ==================================================

const signupForm =
    document.getElementById("signupForm");

if (signupForm) {

    signupForm.setAttribute("novalidate", "true");

    signupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            // Get all inputs directly from signup form
            const inputs =
                signupForm.querySelectorAll("input");

            // First 4 inputs:
            // 1. Full Name
            // 2. Email
            // 3. Password
            // 4. Confirm Password

            const name = inputs[0];
            const email = inputs[1];
            const password = inputs[2];
            const confirmPassword = inputs[3];

            // Find checkbox
            const terms =
                signupForm.querySelector(
                    'input[type="checkbox"]'
                );

            // Check fields exist
            if (
                !name ||
                !email ||
                !password ||
                !confirmPassword
            ) {
                showToast(
                    "Please fill all signup fields."
                );
                return;
            }

            // Check empty fields
            if (
                name.value.trim() === "" ||
                email.value.trim() === "" ||
                password.value.trim() === "" ||
                confirmPassword.value.trim() === ""
            ) {
                showToast(
                    "Please fill all fields."
                );
                return;
            }

            // Check password
            if (
                password.value !==
                confirmPassword.value
            ) {
                showToast(
                    "Passwords do not match."
                );
                return;
            }

            // Check Terms & Conditions
            if (
                terms &&
                !terms.checked
            ) {
                showToast(
                    "Please agree to the Terms & Conditions."
                );
                return;
            }

            // SUCCESS
            showToast(
                "Account created successfully!"
            );

            // Reset after toast appears
            setTimeout(function () {
                signupForm.reset();
            }, 300);

        }
    );
}

    // ==================================================
    // EXPLORE BUTTON
    // ==================================================

    const exploreButtons =
        document.querySelectorAll(".explore-btn");

    exploreButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const productSection =
                    document.querySelector(".product-grid");

                if (productSection) {

                    productSection.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });


    // ==================================================
    // SEARCH
    // ==================================================

    const searchInput =
        document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                const searchValue =
                    searchInput.value
                    .toLowerCase()
                    .trim();

                const products =
                    document.querySelectorAll(".product-card");

                products.forEach(function (product) {

                    const productText =
                        product.textContent.toLowerCase();

                    if (
                        productText.includes(searchValue)
                    ) {
                        product.style.display = "";
                    } else {
                        product.style.display = "none";
                    }

                });

            }
        );

    }


    // ==================================================
    // CART COUNT
    // ==================================================

    updateCartCount();

});


// ======================================================
// SHOW TOAST MESSAGE
// ======================================================

function showToast(message) {

    // Remove old toast
    const oldToast =
        document.getElementById("lunaraToast");

    if (oldToast) {
        oldToast.remove();
    }

    // Create toast
    const toast =
        document.createElement("div");

    toast.id = "lunaraToast";

    toast.innerHTML =
        "✓ " + message;

    // Toast styling
    toast.style.position = "fixed";
    toast.style.top = "90px";
    toast.style.right = "30px";
    toast.style.padding = "16px 28px";
    toast.style.background = "#7b5268";
    toast.style.color = "#ffffff";
    toast.style.borderRadius = "10px";
    toast.style.fontSize = "16px";
    toast.style.fontWeight = "500";
    toast.style.zIndex = "999999";
    toast.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.2)";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-15px)";
    toast.style.transition =
        "all 0.3s ease";

    document.body.appendChild(toast);

    // Show toast
    setTimeout(function () {

        toast.style.opacity = "1";
        toast.style.transform =
            "translateY(0)";

    }, 50);

    // Hide toast
    setTimeout(function () {

        toast.style.opacity = "0";
        toast.style.transform =
            "translateY(-15px)";

        setTimeout(function () {

            if (toast) {
                toast.remove();
            }

        }, 300);

    }, 2500);
}


// ======================================================
// UPDATE CART COUNT
// ======================================================

function updateCartCount() {

    const cart =
        JSON.parse(
            localStorage.getItem("lunaraCart")
        ) || [];

    let totalQuantity = 0;

    cart.forEach(function (item) {

        totalQuantity +=
            item.quantity || 0;

    });

    const cartCount =
        document.getElementById("cartCount");

    if (cartCount) {

        cartCount.textContent =
            totalQuantity;

    }

}