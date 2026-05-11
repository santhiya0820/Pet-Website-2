function placeOrder(){

let email = document.getElementById("email").value.trim();
let firstName = document.getElementById("firstname").value.trim();
let address = document.getElementById("address").value.trim();
let phone = document.getElementById("phone").value.trim();

if(!email || !firstName || !address || !phone){
    alert("Please fill all details");
    return;
}

let orderData = {
    name: firstName,
    address: address,
    phone: phone,
    email: email
};

localStorage.setItem("orderData", JSON.stringify(orderData));

localStorage.removeItem("cart");

window.location.href = "order-success.html";
}

// Get cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let orderItems = document.getElementById("orderItems");
let subtotal = 0;

// Safety check
if(!orderItems){
  console.log("orderItems div not found");
}

// Clear
orderItems.innerHTML = "";

// Loop cart
cart.forEach(item => {

  let itemTotal = item.price * item.qty;
  subtotal += itemTotal;

  orderItems.innerHTML += `
    <div style="display:flex; gap:10px; margin-bottom:10px; border-bottom:1px solid #ddd; padding-bottom:10px;">
      
      <img src="${item.img || 'https://via.placeholder.com/60'}" width="60">

      <div>
        <p>${item.name}</p>
        <p>₹${item.price}</p>
        <p>Qty: ${item.qty}</p>
        <p><b>₹${itemTotal}</b></p>
      </div>

    </div>
  `;
});

// Show totals
document.getElementById("subtotal").innerText = subtotal;
document.getElementById("total").innerText = subtotal + 99;

let discount = 0;

function applyCoupon(){

  let code = document.getElementById("couponInput").value.trim();

  if(code === "92921"){
    discount = 0.10; // 10%
    alert("10% Discount Applied!");
  }
  else if(code === "SAVE20"){
    discount = 0.20; // 20%
    alert("20% Discount Applied!");
  }
  else{
    discount = 0;
    alert("Invalid Coupon");
  }

  updateTotal();
}

function updateTotal(){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let subtotal = 0;

  cart.forEach(item=>{
    subtotal += item.price * item.qty;
  });

  let discountAmount = subtotal * discount;
  let finalTotal = subtotal - discountAmount + 99;

  document.getElementById("subtotal").innerText = subtotal;
  document.getElementById("total").innerText = finalTotal.toFixed(2);
}