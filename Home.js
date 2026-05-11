function scrollRight(){
    document.getElementById("productSlider").scrollBy({
        left:600,
        behavior:"smooth"
    });
}

function scrollLeft(){
    document.getElementById("productSlider").scrollBy({
        left:-600,
        behavior:"smooth"
    });
}

let index = 0;
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dots span");

function showSlide(i){
  if(i >= slides.length) index = 0;
  if(i < 0) index = slides.length - 1;

  document.querySelector(".slides").style.transform =
    `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

function currentSlide(i){
  index = i;
  showSlide(index);
}

// Auto slide
setInterval(()=>{
  index++;
  showSlide(index);
},3000);

// Shop button
function goShop(){
  window.location.href = "product.html";
}