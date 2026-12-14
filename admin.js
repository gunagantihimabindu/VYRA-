if(sessionStorage.getItem("adminLoggedIn")!=="true"){
    alert("Please login first!");
    window.location.href="login.html";

}
let products=JSON.parse(localStorage.getItem("products")) || [];
let orders=JSON.parse(localStorage.getItem("orders")) || [];
// calculate order status count
let placedCount=0;
let shippedCount=0;
let outForDeliveryCount=0;
let deliveredCount=0;
let cancelledCount=0;
orders.forEach(function(order){
    if(order.status === "Order Placed"){
        placedCount++;
    }
    else if(order.status === "Shipped"){
        shippedCount++;
    }
    else if(order.status === "Out for Delivery"){
        outForDeliveryCount++;
    }
    else if(order.status === "Delivered"){
        deliveredCount++;
    }
    else if(order.status === "Cancelled"){
        cancelledCount++;
    }
});

    document.getElementById("placedCount").textContent=placedCount;
    document.getElementById("shippedCount").textContent=shippedCount;
    document.getElementById("outForDeliveryCount").textContent=outForDeliveryCount;
    document.getElementById("deliveredCount").textContent=deliveredCount;
    document.getElementById("cancelledCount").textContent=cancelledCount;

document.getElementById("totalProducts").textContent=products.length;
document.getElementById("totalOrders").textContent=orders.length;
let totalSales=0;
orders.forEach(function(order){
    if(order.status!=="Cancelled"){
        totalSales +=Number(order.totalAmount) ||0;
    }
});
document.getElementById("totalSales").textContent="₹"+totalSales;

//Display all products in admin dashboard
const adminProducts=document.getElementById("adminProducts");
products.forEach(function(product,index){
    adminProducts.innerHTML +=`
    <tr>
    <td class="text-center"><img src="${product.image}"  class="admin-img"> </td>
    <td>${product.name}</td>
    <td>${product.price}</td>
    <td>${product.category}</td>
    <td>
    <div class="d-flex flex-column gap-2 align-items-start"> 
    <button class="btn btn-info btn-sm viewProduct w-100 me-4" data-product-index="${index}">View</button>
    <button class="btn btn-warning btn-sm editProduct w-100 me-4" data-product-index="${index}">Edit</button>
    <button class="btn btn-danger btn-sm deleteProduct w-100" data-product-index="${index}">Delete</button>
    </div>

    </td>
    </tr>
    
    `;
});
//Display all orders in admin dashboard
const adminOrders=document.getElementById("adminOrders");
orders.forEach(function(order,index){
    adminOrders.innerHTML +=`
    <tr>
    <td>${index + 1}</td>
    <td>${order.customerName}</td>
    <td>${order.phone}</td>
    <td>${order.totalAmount}</td>
    <td>${order.paymentMethod}</td>
    <td>
    <select class="form-select orderStatus" data-order-index="${index}">
        <option value="Order Placed" ${order.status === "Order Placed" ? "selected" : ""}>Order Placed</option>
        <option value="Shipped" ${order.status === "Shipped" ? "selected" : ""}>Shipped</option>
        <option value="Out for Delivery" ${order.status === "Out for Delivery" ? "selected" : ""}>Out for Delivery</option>
        <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
        <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
    </select>
</td>

    </tr> 
    
    `;
});

// Update order status
const statusDropdowns = document.querySelectorAll(".orderStatus");

statusDropdowns.forEach(function(dropdown) {
    dropdown.addEventListener("change", function() {
        const orderIndex = this.getAttribute("data-order-index");

        orders[orderIndex].status = this.value;

        localStorage.setItem("orders", JSON.stringify(orders));

        alert("Order status updated successfully!");
    });
});
// Delete product from Admin Dashboard
const deleteButtons = document.querySelectorAll(".deleteProduct");

deleteButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const productIndex = this.getAttribute("data-product-index");

        if (confirm("Are you sure you want to delete this product?")) {
            products.splice(productIndex, 1);

            localStorage.setItem("products", JSON.stringify(products));

            alert("Product deleted successfully!");

            location.reload();
        }
    });
});

// edit product from Admin Dashboard
const editButtons = document.querySelectorAll(".editProduct");

editButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const productIndex = this.getAttribute("data-product-index");
        const product=products[productIndex];
        const newName=prompt("Enter product name:", product.name);
        const newPrice=prompt("Enter product price:", product.price);
        if (newPrice === null || newPrice.trim()==="" || Number(newPrice)<=0) {
            alert("Enter a valid price.");
            return;
        }
        if (newName === null || newName.trim()==="") {
            return;
        }
            product.name=newName.trim();
            product.price=Number(newPrice);
        const newCategory=prompt("Enter product Category(mobiles,electronics,fashion,furniture):", product.category);    
        if (newCategory === null || newCategory.trim()==="") {
            return;
        }   
        product.category=newCategory.trim().toLowerCase();
        const newDescription=prompt("Enter product Description", product.description);    
        if (newDescription === null || newDescription.trim()==="") {
            return;
        }   
        product.description=newDescription.trim(); 
            localStorage.setItem("products", JSON.stringify(products));
            alert("Product updated successfully!");
            location.reload();
    });
});
// View product details
const viewButtons=document.querySelectorAll(".viewProduct");
viewButtons.forEach(function(button){
    button.addEventListener("click",function(){
        const productIndex=this.getAttribute("data-product-index");
        const product=products[productIndex];
            document.getElementById("viewProductImage").src=product.image;
            document.getElementById("viewProductName").textContent=product.name ;
            document.getElementById("viewProductPrice").textContent=product.price ;
            document.getElementById("viewProductCategory").textContent=product.category ;
            document.getElementById("viewProductDescription").textContent=product.description ;
            document.getElementById("viewProductLocation").textContent=product.location ;

            const modal=new bootstrap.Modal(document.getElementById("viewProductModal"));
            modal.show();
    });
});
// logout
function logoutAdmin(){
    let confirmLogout=confirm("Are you sure you want to logout?");
    if(confirmLogout){
        sessionStorage.removeItem("adminLoggedIn");
        window.location.href="login.html";
    }
}


