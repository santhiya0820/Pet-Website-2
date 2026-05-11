// simple click navigation example

document.querySelectorAll(".service-card").forEach(card=>{

card.addEventListener("click",()=>{

let service = card.innerText;

alert(service + " service page coming soon");

});

});

document.querySelector(".summer-special button")
.addEventListener("click",()=>{
alert("Booking page coming soon");
});

document.querySelector(".monthly-special button")
.addEventListener("click",()=>{
alert("Offers page coming soon");
});

document.querySelectorAll(".offer-card button").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Feature coming soon");

});

});