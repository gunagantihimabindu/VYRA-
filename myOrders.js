const ordersContainer=document.getElementById("ordersContainer");
let orders=JSON.parse(localStorage.getItem("orders")) || [];
if(orders.length===0){
    ordersContainer.innerHTML=`
    <div class="text-center mt-5">
    <h4>No orders found!</h4>
    <p>You haven't placed any orders yet.</p>
    // <a href="product.html" class="btn btn-primary">Start Shopping</a>
    </div>
    `;
    
}
else{
    orders.forEach(function(order,index){
        const trackingStages=["Order Placed","Shipped","Out for Delivery","Delivered"];
        const currentStageIndex=trackingStages.indexOf(order.status);
        let trackingHTML = "";

if (order.status === "Cancelled") {
    trackingHTML = `
        <h6 class="text-danger mt-3">Order Cancelled</h6>
    `;
} else {
    trackingHTML = `<div class="mt-4">`;

    trackingStages.forEach(function(stage, stageIndex) {
        trackingHTML += `
            <div class="mb-2">
                <span class="${stageIndex <= currentStageIndex ? "text-success fw-bold" : "text-muted"}">
                    ${stageIndex <= currentStageIndex ? "✓" : "○"} ${stage}
                </span>
            </div>
        `;
    });

    trackingHTML += `</div>`;
}
        let productDetails="";
        order.products.forEach(function(product){
            productDetails+=`
            <tr>
            <td>${product.name}</td>
            <td>${product.quantity || 1}</td>
            <td>${product.price *(product.quantity || 1)}</td>
            </tr>
            `;
        });
        ordersContainer.innerHTML +=`
        <div class="card shadow-sm mb-4">
        <div class="card-body">
        <h4>Order #${index+1}</h4>
        <p><strong>Order Date:</strong>${order.orderDate}</p><hr>
        <h5>Customer Details</h5>
        <p>Name: ${order.customerName}</p>
        <p>Phone: ${order.phone}</p>
        <p>Email: ${order.email}</p><hr>
        <h5>Delivery Address</h5>
        <p>${order.address.house},${order.address.street},${order.address.city},${order.address.pincode}</p><hr>
        <h5>Ordered Products</h5>
        <div class="table-responsive">
        <table class="table">
        <thead><tr><th>Product</th><th>Quantity</th><th>Price</th></tr></thead>
        <tbody>${productDetails}</tbody>
        </table>
        </div><hr>
        <p><strong>Payment Method:</strong>${order.paymentMethod}</p>
        <h5 class="text-success">Total Amount:${order.totalAmount}</h5>

        <span class="badge ${order.status==="Cancelled"?"bg-danger":"bg-success"}">${order.status}</span>
        ${trackingHTML}
        ${order.status === "Order Placed" ? ` <button class="btn btn-danger btn-sm mt-3 cancel-order" data-order-index="${index}">Cancel Order</button>` : ""}
        ${order.status !== "Cancelled" ? `<select class="form-select mt-3 order-status" data-order-index="${index}">
        <option value="Order Placed" ${order.status==="Order Placed" ? "selected": ""}>Order Placed</option>
        <option value="Shipped" ${order.status==="Shipped" ? "selected": ""}>Shipped</option>
        <option value="Out for Delivery" ${order.status==="Out for Delivery" ? "selected": ""}>Out for Delivery</option>
        <option value="Delivered" ${order.status==="Delivered" ? "selected": ""}>Delivered</option>
        </select> `: ""}
        
        </div> 
        </div>
        `;
    });
        
    }

const statusDropdowns = document.querySelectorAll(".order-status");

statusDropdowns.forEach(function(dropdown) {
    dropdown.addEventListener("change", function() {
        const orderIndex = this.dataset.orderIndex;
        const newStatus = this.value;
        orders[orderIndex].status = newStatus;
        localStorage.setItem("orders", JSON.stringify(orders));
        alert("Order status updated successfully!");

    });
});
const cancelButtons = document.querySelectorAll(".cancel-order");

cancelButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const orderIndex = this.dataset.orderIndex;
        if (confirm("Are you sure you want to cancel this order?")) {
    orders[orderIndex].status = "Cancelled";

    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Order cancelled successfully!");

    location.reload();
}

    });
});