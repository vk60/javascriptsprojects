var na=document.querySelector(".name");
 

var email=document.querySelector(".email");
var number=document.querySelector(".number");
var nameerror=document.querySelector(".nameerror")
var numberror=document.querySelector(".numberror")
var emailerror=document.querySelector(".emailerror")
var btn=document.querySelector(".btn")
var suberror=document.querySelector(".suberror")
function Namevalidation(){
    if(na.value.trim().length==0){
       nameerror.innerHTML="Please enter the valid Name"
       nameerror.style.color="red";
       return false;
    }
      else if(!na.value.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
         nameerror.innerHTML="Please enter the Full Name"
         nameerror.style.color="red";
         return false;
    }
       else{
        nameerror.innerHTML="Valid";
        nameerror.style.color="green";
        return true;
       }
  
        
    
} 
function numbvalid(){
  if(number.value.trim().length==0){
    numberror.innerHTML="Please enter the valid number"
     numberror.style.color="red"
    return false;
  }
  else if(number.value.length!==10){
     numberror.innerHTML="Phone number should be 10 digit"
      numberror.style.color="red"
     return false;
  }
  else if(!number.value.match(/^[0-9]{10}$/)){
     numberror.innerHTML="Number is required"
      numberror.style.color="red"
     return false;
  }
  else if(number.value.length==10){
     numberror.innerHTML="Number is valid";
     numberror.style.color="green"
     return true;
  }
}
function emailvalid(){
   if(email.value.trim().length==0){
    emailerror.innerHTML="Email should be valid";
   }
   else if(!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
    emailerror.innerHTML="Email should follow email format";
   }
   else{
    emailerror.innerHTML="Valid";
    emailerror.style.color="green"
   }  
}
btn.addEventListener("click",(e)=>{
    e.preventDefault();
    if(!Namevalidation() || !numbvalid()||!emailvalid){
        suberror.style.display='block';
      suberror.innerHTML="Please fix error to submit"
      setTimeout(function(){
        suberror.style.display="none";
      },3000);
      return false;
    }
})