// Add product
const addProductForm=document.getElementById("addProductForm");
addProductForm.addEventListener("submit",function(event){
    event.preventDefault();
    console.log("Form submitted successfully");
    const productName=document.getElementById("productName").value;
    const productPrice=document.getElementById("productPrice").value;
    const productCategory=document.getElementById("productCategory").value;
    const productDescription=document.getElementById("productDescription").value;
    const productLocation=document.getElementById("productLocation").value;
    const productImage=document.getElementById("productImage").files[0];
    //validate price
    if(Number(productPrice)<=0){
        alert("Please enter a valid price greater than 0");
        return;
    }
    //Get image data
    const reader=new FileReader();
    reader.readAsDataURL(productImage);
    reader.addEventListener("load",function(){
        const imageData=reader.result;
    //create product object
    const product={id: Date.now(),name:productName,price:Number(productPrice),category:productCategory,description:productDescription,location:productLocation,image:imageData};
    //convert to JSON
    let storedProducts=JSON.parse(localStorage.getItem("products") || "[]");
    let products=Array.isArray(storedProducts)?storedProducts : [];
    //Add new products
    products.push(product);
    // Save products
    localStorage.setItem("products",JSON.stringify(products));
    //success message
    alert("Product added successfully");
    //reset form
    addProductForm.reset();
    });
});
    //image preview functionality
    const productImageInput=document.getElementById("productImage");
    productImageInput.addEventListener("change",function(){
        const file=productImageInput.files[0];
        if(file){
            const imageURL=URL.createObjectURL(file);
            document.getElementById("imagePreview").src=imageURL;
        }
});
