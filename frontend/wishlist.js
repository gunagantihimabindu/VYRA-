// Display wishlist products
function displayWishlist() {

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    let wishlistContainer = document.getElementById("wishlistContainer");
    let emptyWishlist = document.getElementById("emptyWishlist");

    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {
        emptyWishlist.style.display = "block";
        return;
    }

    emptyWishlist.style.display = "none";
    wishlist.forEach(function(product) {
        wishlistContainer.innerHTML += `
            <div class="col-6 ">
                <div class="card wishlist-card">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body">
                        <h6 class="card-title">${product.name}</h6>
                        <p>₹${product.price}</p>
                        <div class="wishlist-actions">
                             <button class="btn remove-btn btn-outline-dark "
                                onclick="removeFromWishlist('${product.id}')">
                                <i class="bi bi-trash"></i> 
                            </button>
                            <button class="btn add-btn "
                                onclick="addWishlistToCart('${product.id}')">
                               <i class="bi bi-bag"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}


// Remove product from wishlist
function removeFromWishlist(productId) {

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist = wishlist.filter(function(product) {
        return String(product.id) !== String(productId);
    });

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    displayWishlist();
}


// Add wishlist product to cart
function addWishlistToCart(productId) {

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let selectedProduct = wishlist.find(function(product) {
        return String(product.id) === String(productId);
    });

    if (!selectedProduct) return;

    let existingProduct = cart.find(function(item) {
        return String(item.id) === String(productId);
    });

    if (existingProduct) {
        existingProduct.quantity = (existingProduct.quantity || 1) + 1;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("Product added to cart successfully!");
}


// Update cart count
function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = document.getElementById("cartCount");

    if (!count) return;

    let totalCount = cart.reduce(function(total, item) {
        return total + (item.quantity || 1);
    }, 0);

    count.textContent = totalCount;
    count.style.display = totalCount === 0 ? "none" : "inline-block";
}


// Load wishlist
displayWishlist();
updateCartCount();