 const box=document.querySelector(".box");
 const btn=document.querySelector(".btn");
 const input=document.querySelector(".inpt");
 const lists=document.querySelector(".lists");
 var li;
 
 btn.addEventListener("click",()=>{
  if(input.value===""){
    alert("please enter the list to do");
  }
  else{
     li=document.createElement("li");
     li.innerHTML=input.value;
     
    lists.appendChild(li);
    let span=document.createElement("span");
     span.classList.add("cross");
     span.innerHTML="\u00d7";
     li.appendChild(span);
    
  }
  input.value=" ";
  savedata();
 })
 lists.addEventListener("click",(e)=>{
      if(e.target.tagName === "LI"){
         
          e.target.classList.toggle("checked");
          savedata();
       }else if(e.target.tagName === "SPAN"){
           e.target.parentElement.remove();
           savedata()
       } 

     
       
 },false)
function savedata(){
  localStorage.setItem("data",lists.innerHTML);
}
function show(){
  lists.innerHTML=localStorage.getItem("data");
}
show();
  
 