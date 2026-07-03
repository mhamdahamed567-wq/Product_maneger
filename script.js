let Product_Name = document.getElementById("Product Name");
let Product_Price = document.getElementById("Product Price");
let Message = document.getElementById("Message"); 
let Product_Quantity = document.getElementById( "Product Quantity");
let Save_button = document.getElementById("Save button");
let saved_product = localStorage.getItem("products");
let products = []; 
let product_list = document.getElementById("product list");
let edit_index = null;

if (saved_product !== null){
    products = JSON.parse(saved_product);
}

function saveproduct(){
    localStorage.setItem("products" , JSON.stringify(products))
}

function displayproduct(){
    product_list.innerHTML = "";

    products.forEach(function(product,index){
        product_list.innerHTML += `
        <div class = "product-card">
            <h3>${product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>Quantity: ${product.quantity}</p>
            <button onclick = "editproduct(${index})">Edit</button>
            <button onclick = "deleteproduct(${index})">Delete</button>

        </div>
        `;
    });

}

Save_button.addEventListener("click", function(){
    let product = {
        name : Product_Name.value,
        price : Product_Price.value,
        quantity : Product_Quantity.value
    }
    if(edit_index === null){
        products.push(product);
        Message.textContent = "product added successfully";
    
    }else {
        products[edit_index]= product;
        edit_index = null;
        Save_button.textContent = "save product";
        Message.textContent = "product updated successfully";
    }

    saveproduct();
    displayproduct();
    Product_Name.value = "";
    Product_Price.value = "";
    Product_Quantity.value = ""; 
})

function editproduct(index){
    Product_Name.value = products[index].name;
    Product_Price.value = products[index].price;
    Product_Quantity.value = products[index].quantity;

    edit_index = index;
    Save_button.textContent = "update product";
}

function deleteproduct(index){
    products.splice(index,1);

    saveproduct();
    displayproduct();
    Message.textContent = "product deleted";
}

displayproduct();
