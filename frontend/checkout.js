let cart =JSON.parse(localStorage.getItem("cart")) || [];
const checkoutItems=document.getElementById("checkoutItems");
cart.forEach(function(product){
    checkoutItems.innerHTML+=`
    <tr>
    <td>${product.name}</td>
    <td>${product.quantity || 1}</td>
    <td>${product.price * (product.quantity || 1)}</td>
    </tr>

    `;
});
let subtotal=0;
cart.forEach(function(product){
    subtotal +=product.price*(product.quantity ||1);
});
document.getElementById("subtotal").textContent="₹"+subtotal;
const deliveryCharges=50;
const totalAmount=subtotal+deliveryCharges;
document.getElementById("totalAmount").textContent="₹"+(totalAmount);


// order details
const checkoutForm=document.getElementById("checkoutForm");
checkoutForm.addEventListener("submit",function(event){
    event.preventDefault();
    // object
    const customerName=document.getElementById("fullName").value;
    const phone=document.getElementById("phone").value;
    const email=document.getElementById("email").value;
    const house=document.getElementById("house").value;
    const street=document.getElementById("street").value;
    const city=document.getElementById("city").value;
    const pincode=document.getElementById("pincode").value;
    const paymentMethod=document.querySelector('input[name="payment"]:checked').value;

    
    const order={customerName:customerName,phone:phone,email:email,
          address:{house:house,street:street,city:city,pincode:pincode},
          paymentMethod:paymentMethod,status:"OrderPlaced",
          products:cart,
          subtotal:subtotal,
          deliveryCharges:deliveryCharges,
          totalAmount:totalAmount,
          orderDate:new Date().toLocaleString()
    };
    let orders=JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders",JSON.stringify(orders));
    localStorage.removeItem("cart");



    alert("Order placed Successfully");
    window.location.href="orderSuccess.html";
});
