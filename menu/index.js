var lists=document.querySelector(".lists");
var input=document.querySelector(".inpt-text");
var inputcontainer=document.querySelector(".hero");
var options=document.querySelectorAll(".option")
 var arrows=document.querySelector(".rotate")
  inputcontainer.onclick=function(){
    lists.classList.toggle("hide");
     arrows.classList.toggle("rotate")
  }
for(op of options){
    op.onclick=function(){
        input.innerHTML=this.innerText;
        lists.classList.toggle("hide");
        arrows.classList.toggle("rotate")
    }
}
 