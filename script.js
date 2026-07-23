const reveal=document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

reveal.forEach(el=>{

let top=el.getBoundingClientRect().top;

if(top<window.innerHeight-100){

el.classList.add("active");

}

})

})

document.querySelectorAll("a").forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

document.querySelector(link.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
})

})

})

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

})

const btn=document.getElementById("theme-btn");

btn.onclick=()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

btn.innerHTML='<i class="fas fa-sun"></i>';

}else{

btn.innerHTML='<i class="fas fa-moon"></i>';

}

}