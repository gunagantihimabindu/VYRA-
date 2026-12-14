const cart =JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer=document.getElementById("cartContainer");
if(cart.length>0){
    cartContainer.innerHTML ="";
}
const orderDetails=document.getElementById("orderDetails");
if(cart.length==0){
    orderDetails.style.display="none";
}
else{
    orderDetails.style.display="block"
}
cart.forEach(function(product,index){
    cartContainer.innerHTML +=`
    <div class="cart-item border-bottom pb-3 mb-3">
    <div class=" d-flex align-items-start gap-3">
    <div class="cart-image"> 
    <img src="${product.image}" style="width:120px;height:120px;object-fit:cover;" class="me-4">
    </div>
    <div class="cart-details flex-grow-1 mt-2">
    <h5>${product.name}</h5>
    <p class="mb-2">₹${product.price}</p>

    <div class="d-flex align-items-center gap-2 mb-3">
    <button class="btn btn-sm btn-outline-secondary" onclick="decreaseQuantity(${index})" > - </button>
    <span>${product.quantity || 1}</span>
    <button class="btn btn-sm btn-outline-secondary" onclick="increaseQuantity(${index})" > + </button>
    </div>
    </div>
    </div>
    <div class="text-end mt-3"> 
    <button class="btn border btn-sm pb-2 mt-2" onclick="removeFromCart(${index})"><img class="me-1" src="images/remove.png" style="width:18px;height:18px;object-fit:cover;">Remove</button>
    </div>

    </div>
    `;
});
function updateCartCount(){
    const count=document.getElementById("cartCount");
    if(cart.length===0){
        count.style.display="none";
    }
    else{
        count.style.display="inline-block";
        count.textContent=cart.length;
    }

}
updateCartCount();

function removeFromCart(index){
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    location.reload();
}
let totalPrice=0;
cart.forEach(function(product){
    totalPrice+=product.price * (product.quantity || 1);
});
document.getElementById("totalPrice").textContent="₹"+totalPrice;

function increaseQuantity(index){
    cart[index].quantity=(cart[index].quantity || 1)+1;
    localStorage.setItem("cart",JSON.stringify(cart));
    location.reload();
}
function decreaseQuantity(index){
    if(cart[index].quantity > 1){
        cart[index].quantity -=1;
    }else{
        cart.splice(index,1);
    }
    localStorage.setItem("cart",JSON.stringify(cart));
    location.reload();
} 