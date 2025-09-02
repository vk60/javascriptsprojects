var inpt=document.querySelector(".inpt");
var img=document.querySelector(".qr");
 var btn=document.querySelector(".btn");
 btn.addEventListener("click",()=>{
    if(inpt.value==""){
        alert("Please enter  text or url")
    }else{
      var url= "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+inpt.value;
      img.src=url;
      
    }
 })