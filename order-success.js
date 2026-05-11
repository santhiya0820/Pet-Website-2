let order = JSON.parse(localStorage.getItem("orderData"));

document.getElementById("name").innerText = order.name;
document.getElementById("address").innerText = order.address;
document.getElementById("phone").innerText = order.phone;
document.getElementById("email").innerText = order.email;

function goHome(){
window.location.href="Home.html";
}