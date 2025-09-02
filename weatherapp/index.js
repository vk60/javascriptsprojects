 var input=document.querySelector(".inpt");
 
 var search=document.querySelector(".btn");

  var img=document.querySelector(".img");
 
  var citys=document.querySelector(".citys")
async function getWeather(city) {
    
    if(city===""){
      alert("Please enter the valid city address");
    }else{
       
      
     
      const apiKey = '15999eda9a4c8e704d8c6d439b2a5a65';
      const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
      
          var response=await fetch(apiUrl+city +`&appid=${apiKey}`);
          if(!response.ok){
            alert("Plsease enter the valid data")         }
        
          const data=await response.json();
           document.querySelector(".citys").innerHTML=data.name;
           document.querySelector(".res").innerHTML=Math.round(data.main.temp) + "°c";
           document.querySelector(".wind").innerHTML=data.wind.speed +"km/h";
           document.querySelector(".sp").innerHTML=data.main.humidity +"%";
            
          if(data.weather[0].main=="Clouds"){
            img.src="images/clouds.png";
          }
          else if(data.weather[0].main=="Clear"){
              img.src="images/clear.png";
          }
          else if(data.weather[0].main=="Rain"){
            img.src="images/rain.png";
        }
        else if(data.weather[0].main=="Drizzle"){
          img.src="images/drizzle.png";
      }
      else if(data.weather[0].main=="Mist"){
        img.src="images/mist.png";
    }
      }
      document.querySelector(".weather").style.display="block";
 }
 
 
search.addEventListener("click",()=>{
   getWeather(input.value.trim());
})
 