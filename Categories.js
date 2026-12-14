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