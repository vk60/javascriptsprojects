var btn=document.querySelector(".btn");
var ok=document.querySelector(".ok");
var popup=document.querySelector(".popup");
btn.addEventListener("click",()=>{
   popup.classList.add("open-popup"); 
})
ok.addEventListener("click",()=>{
    popup.classList.remove("open-popup");
})