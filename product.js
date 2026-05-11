
// ================== QUANTITY ==================
let qty = 1;

function changeQty(val) {
  qty += val;

  if (qty < 1) qty = 1;

  document.getElementById("qty").innerText = qty;
}
// ================== ADD TO CART ==================
document.querySelector(".cart").addEventListener("click", function(){

  let product = {
    name: document.getElementById("productName").innerText,
    price: 1899, // number (important)
    image: document.getElementById("productImg").src,
    qty: qty
  };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // check existing product
  let existing = cart.find(item => item.name === product.name);

  if(existing){
    existing.qty += qty;
  } else {
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to Cart ✅");

  window.location.href = "cart.html";
});


// ================== ⭐ RATING ==================
function setRating(value){

  const stars = document.querySelectorAll(".star");

  stars.forEach((star, index) => {
    if(index < value){
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }
  });

}


// ================== REVIEW SUBMIT ==================
function submitReview(){

  let text = document.getElementById("reviewText").value;
  let name = document.getElementById("name").value;

  if(text === "" || name === ""){
    alert("Fill all fields");
    return;
  }

  let review = {
    name: name,
    text: text
  };

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

  reviews.push(review);

  localStorage.setItem("reviews", JSON.stringify(reviews));

  displayReviews();

  // clear fields
  document.getElementById("reviewText").value = "";
  document.getElementById("name").value = "";
}


// ================== DISPLAY REVIEWS ==================
function displayReviews(){

  let reviewList = document.getElementById("reviewList");

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

  reviewList.innerHTML = "";

  reviews.forEach(r => {
    reviewList.innerHTML += `
      <div style="background:#eee; padding:15px; margin:10px 0; border-radius:10px;">
        <h4>${r.name}</h4>
        <p>${r.text}</p>
      </div>
    `;
  });

}

// load reviews on page load
displayReviews();

function addToCart(){

let name = document.getElementById("productName").innerText;
let priceText = document.getElementById("productPrice").innerText;

// ₹ remove பண்ணி number ஆக்குறது
let price = parseInt(priceText.replace(/[^0-9]/g, ""));

let qty = parseInt(document.getElementById("qty").innerText);

// existing cart get
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// same product already irukka check
let existing = cart.find(item => item.name === name);

if(existing){
    existing.qty += qty;
}else{
    cart.push({
        name: name,
        price: price,
        qty: qty
    });
}

// save to localStorage
localStorage.setItem("cart", JSON.stringify(cart));

// redirect to cart page
window.location.href = "cart.html";
}