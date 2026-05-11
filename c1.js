const sort = document.getElementById("sort");

sort.addEventListener("change", function(){

let container = document.getElementById("productContainer");

let cards = Array.from(container.children);

if(this.value === "low"){

cards.sort((a,b)=>

a.dataset.price - b.dataset.price);

}

else if(this.value === "high"){

cards.sort((a,b)=>

b.dataset.price - a.dataset.price);

}

cards.forEach(card=>container.appendChild(card));

});

function filterProducts(category){

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

if(category==="all" || card.dataset.category===category){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}

function searchProducts(){

  let input = document.getElementById("searchInput").value.toLowerCase();

  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    let name = card.querySelector(".product-name").innerText.toLowerCase();

    if(name.includes(input)){
      card.style.display = "block";
    }else{
      card.style.display = "none";
    }

  });

}
// Toggle dropdown
function toggleDropdown(){
  let dropdown = document.getElementById("filterDropdown");

  if(dropdown.style.display === "block"){
    dropdown.style.display = "none";
  }else{
    dropdown.style.display = "block";
  }
}


// Filter function (already you have)
function filterProducts(category){

  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    if(category === "all" || card.dataset.category === category){
      card.style.display = "block";
    }else{
      card.style.display = "none";
    }

  });

  // close dropdown after select
  document.getElementById("filterDropdown").style.display = "none";
}

function headerSearch(){

  let input = document.getElementById("headerSearch").value.toLowerCase();

  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    let name = card.querySelector("h4").innerText.toLowerCase();

    if(name.includes(input)){
      card.style.display = "block";
    }else{
      card.style.display = "none";
    }

  });

}