var feild=document.querySelector(".search-feild");
var search=document.querySelector(".search");
var result=document.querySelector(".search-results");
var input=document.querySelector(".inpt");
var show=document.querySelector(".show-more")
let keyword="";
const acess="AN_tKzBJvUojtNxhCIeXAJ7dJPmhV9CRUFmGMDnSGn4";
let page=1;
async function searchimages() {
    keyword=input.value;
 
    var url= `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${acess}&per_page=12`;
    var response=await fetch(url);
    var data=await response.json();
    if(page===1){
        result.innerHTML="";
    }
    const res=data.results;
    res.map((ele)=>{
        const image=document.createElement("img");
        image.src=ele.urls.small;
        const a=document.createElement("a");
        a.href=ele.links.html;
        a.target="_blank";
        a.appendChild(image);
        result.appendChild(a);
    })
    show.style.display="block";
}
feild.addEventListener("submit",(e)=>{
  e.preventDefault();
  page=1;
  searchimages();
});
show.addEventListener("click",()=>{
    page++;
    searchimages();
})
