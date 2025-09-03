let menu = document.getElementById("menu");
let header = document.getElementById("header-menu");

menu.addEventListener("click", function(){
    header.classList.toggle("slide")
    if(header.classList == "header-menu slide"){
        menu.classList.remove("fa-bars")
        menu.classList.add("fa-x")
    }else{
        menu.classList.add("fa-bars")
        menu.classList.remove("fa-x")
    }
})