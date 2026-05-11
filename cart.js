let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart(){

let table = document.getElementById("cartTable");
table.innerHTML="";

let subtotal = 0;

cart.forEach((item,index)=>{

let sub = item.price * item.qty;
subtotal += sub;

table.innerHTML += `
<tr>

<td>
<button onclick="removeItem(${index})">X</button>
</td>

<td>${item.name}</td>

<td>₹${item.price}</td>

<td>
<button class="qty-btn" onclick="changeQty(${index},-1)">-</button>
${item.qty}
<button class="qty-btn" onclick="changeQty(${index},1)">+</button>
</td>

<td>₹${sub}</td>

</tr>
`;

});

document.getElementById("subtotal").innerText=subtotal;
document.getElementById("total").innerText=subtotal+99;

localStorage.setItem("cart",JSON.stringify(cart));

}

function changeQty(index,value){

cart[index].qty += value;

if(cart[index].qty < 1){
cart[index].qty = 1;
}

renderCart();
}

function removeItem(index){

cart.splice(index,1);
renderCart();

}

renderCart();

function goCheckout(){
window.location.href="checkout.html";
}