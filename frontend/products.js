// filter by price
const sortPrice=document.getElementById("sortPrice");
sortPrice.addEventListener("change",function(){
    const productContainer=document.getElementById("newProductsContainer");
    const products=Array.from(productContainer.querySelectorAll(".col-12"));
    products.sort(function(a,b){
        const priceA=Number(a.querySelector(".card").dataset.price);
        const priceB=Number(b.querySelector(".card").dataset.price);
            if(sortPrice.value==="low"){
                return priceA-priceB;
            }
            if(sortPrice.value==="high"){
                return priceB-priceA;
            }
        });
        products.forEach(function(product){
            productContainer.appendChild(product);

        });
    });

//filter search
const searchProducts=document.getElementById("searchProducts");
searchProducts.addEventListener("input",function(){
    const searchValue=searchProducts.value.toLowerCase();
    const products=document.querySelectorAll(".col-12.col-sm-6.col-lg-3");
    products.forEach(function(product){
        const productName= product.querySelector(".card-title").textContent.toLowerCase();
        
        if(productName.includes(searchValue)){
            product.style.display="";
        }
        else{
            product.style.display="none";
        }
    });
});





//filter category
const filterCategory=document.getElementById("filterCategory");
filterCategory.addEventListener("change",function(){
    const selectedCategory=filterCategory.value;
    const products=document.querySelectorAll("#newProductsContainer > .col-12");

    products.forEach(function(product){
        const productCategory=product.querySelector(".card").dataset.category;
       
        if(selectedCategory==="all" || productCategory===selectedCategory){
            product.style.display="";
        }
        else{
            product.style.display="none";
        }
    });
});

// add new products
const newProductsContainer=document.getElementById("newProductsContainer");
const savedProducts=JSON.parse(localStorage.getItem("products")) || [];
savedProducts.forEach(function(product){
    newProductsContainer.innerHTML += `
    <div class="col-12 col-sm-6 col-lg-3"> 
    <div class="card h-100" data-price="${product.price}" data-category="${product.category}">
    <img class="card-img-top" src="${product.image}" alt="${product.name}">
    <button class="wishlist-heart" data-id="${product.id}" onclick="addToWishlist('${product.id}',this)"><i class="bi bi-heart"></i></button>

    <div class="card-body">
    <h5 class="card-title">${product.name}</h5>
    <p class="card-text">${product.description}</p>
    <h5>₹${product.price}</h5>
    <button class="btn btn-primary w-100 mb-2" onclick="addToCart('${product.id}')"> Add to Cart</button>
    <button class="btn btn-outline-success w-100 mb-2" onclick="addToCart('${product.id}')">Buy Now</button>

    </div>
    </div> 
    </div>
    
    `;
});
const params=new URLSearchParams(window.location.search);
//Home search
const initialSearch=params.get("search");
if(initialSearch){
    searchProducts.value=initialSearch;
    searchProducts.dispatchEvent(new Event("input"));
}
//Home mobile category
const selectedCategory=params.get("category");
if(selectedCategory){
    filterCategory.value=selectedCategory;
    filterCategory.dispatchEvent(new Event("change"));
}


function addToCart(productId){
    const selectedProduct=savedProducts.find(function(product){
        return String(product.id)===String(productId);
    });
    if(!selectedProduct){
        return;
    }
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    let existingProduct=cart.find(function(item){
        return String(item.id)===String(selectedProduct.id);
    });
    if(existingProduct){
        existingProduct.quantity=(existingProduct.quantity ||1)+1;
    }
    else{
        let product={...selectedProduct,quantity: 1};
        cart.push(product);
}
    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCount();
    alert("Product added to cart successfully");

}
function updateCartCount(){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    let count=document.getElementById("cartCount");
    if(cart.length===0){
        count.style.display="none";
    }
    else{
        count.style.display="inline-block";
        count.textContent=cart.length;
    }
}
updateCartCount();



function addStaticToCart(button) {
    let card = button.closest(".card");

    let product = {
        id: Date.now(),
        name: card.querySelector(".card-title").textContent,
        price: Number(card.dataset.price),
        image: card.querySelector("img").src,
        description: card.querySelector(".card-text").textContent,
        category: card.dataset.category,
        quantity:1
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existingProduct=cart.find(function(item){
        return item.name===product.name;
});
    if(existingProduct){
        existingProduct.quantity +=1;
    }
    else{
    cart.push(product);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Product added to cart successfully!");
}
//dynamic wishlist
function addToWishlist(productId,button) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let selectedProduct = savedProducts.find(function(product) {
        return String(product.id) === String(productId);
    });
    if (!selectedProduct) return;
    let alreadyExists = wishlist.some(function(product) {
        return String(product.id) === String(productId);
    });
    if (alreadyExists) {
        wishlist=wishlist.filter(function(product){
            return String(product.id) !== String(productId);
        });
        button.classList.remove("liked");
        button.innerHTML = '<i class="bi bi-heart"></i>';
        alert("Removed from wishlist")
    }
    else{
        wishlist.push(selectedProduct);
        button.classList.add("liked");
        button.innerHTML = '<i class="bi bi-heart-fill"></i>';
        alert("Product saved in wishlist");
    }
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
}
//dynamic update wishlist  
function updateWishlistHearts() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    document.querySelectorAll(".wishlist-heart").forEach(function(button){
        let productCard=button.closest(".card");
        let productName=productCard.querySelector(".card-title").textContent;
        let product=savedProducts.find(function(item){
            return String(item.id)===String(button.getAttribute("data-id"));
        });
        if(product && wishlist.some(function(item){
            return String(item.id)===String(product.id);
        })){
             button.classList.add("liked");
             button.innerHTML = '<i class="bi bi-heart-fill"></i>';
        }
    });
}
// Static wishlist
function addStaticToWishlist(button) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let card = button.closest(".card");
    let productName = card.querySelector(".card-title").textContent.trim();

    let product = {
        id: "static-" + productName.toLowerCase().replace(/\s+/g, "-"),
        name: productName,
        description: card.querySelector(".card-text").textContent,
        price: Number(card.dataset.price),
        image: card.querySelector(".card-img-top").getAttribute("src")
    };

    let alreadyExists = wishlist.some(function(item) {
        return String(item.id) === String(product.id);
    });

    if (alreadyExists) {
        wishlist = wishlist.filter(function(item) {
            return String(item.id) !== String(product.id);
        });
        button.innerHTML = '<i class="bi bi-heart"></i>';
        button.classList.remove("liked");
        alert("Removed from wishlist");

    } else {
        wishlist.push(product);
        button.innerHTML = '<i class="bi bi-heart-fill"></i>';
        button.classList.add("liked");
        alert("Product saved in wishlist");
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}
//static update wishlist  
function updateStaticWishlistHearts() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    document.querySelectorAll(".wishlist-heart").forEach(function(button) {
        let card = button.closest(".card");
        if (!card || button.hasAttribute("data-id")) return;

        let productName = card.querySelector(".card-title").textContent.trim();
        let productId = "static-" + productName.toLowerCase().replace(/\s+/g, "-");
        let alreadyExists = wishlist.some(function(item) {
            return String(item.id) === String(productId);
        });

        if (alreadyExists) {
            button.classList.add("liked");
            button.innerHTML = '<i class="bi bi-heart-fill"></i>';
        } else {
            button.classList.remove("liked");
            button.innerHTML = '<i class="bi bi-heart"></i>';
        }
    });
}


const searchToggle = document.getElementById("searchToggle");

searchToggle.addEventListener("click", function () {
    document.querySelector(".nav-search").classList.toggle("active");

    if (document.querySelector(".nav-search").classList.contains("active")) {
        searchProducts.focus();
    }
});
updateWishlistHearts();
updateStaticWishlistHearts();
