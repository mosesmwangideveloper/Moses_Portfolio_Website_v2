var navLinks = document.getElementById("navLinks");

function showMenu(){
    navLinks.style.right = "0";
}

function hideMenu(){
    navLinks.style.right = "-200px";
}

/*-------- Projects Page Filter --------*/
var filterBtns = document.querySelectorAll(".filter-btn");
var projectCards = document.querySelectorAll(".project-col");

filterBtns.forEach(function(btn){
  btn.addEventListener("click", function(){
    filterBtns.forEach(function(b){ b.classList.remove("active"); });
    btn.classList.add("active");

    var filter = btn.getAttribute("data-filter");

    projectCards.forEach(function(card){
      var category = card.getAttribute("data-category");
      if (filter === "all" || category.indexOf(filter) !== -1) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
});