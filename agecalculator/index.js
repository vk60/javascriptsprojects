var curent=new Date();
var userinput=document.querySelector(".inpt");
userinput.max=new Date().toISOString();
var btn=document.querySelector(".btn");
btn.addEventListener("click",()=>{
    let birthdate=new Date(userinput.value);
    let d1=birthdate.getDate();
    let m1=birthdate.getMonth()+1;
    let y1=birthdate.getFullYear();

    let d2=curent.getDate();
    let m2=curent.getMonth()+1;
    let y2=curent.getFullYear();
    let d3,m3,y3;
    y3=y2-y1;
    if(m2>=m1){
        m3=m2-m1;
     }
     else{
         y3--;
        m3=12+m2-m1;
     }
    if(d2>=d1){
        d3=d2-d1;
     }
     else{
         m3--;
          d3=getdays(y1,m1)+d2-d1;
     }
     if(m3<0){
         m3=11;
        y3--;
     }
    var span=document.querySelector("span").innerHTML=  `Years =${y3} Month=${m3} Days=${d3}`;
})
 function getdays(year,month){     
    return new Date(year,month,0).getDate();
 }
