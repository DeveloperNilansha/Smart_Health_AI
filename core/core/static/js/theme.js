document.addEventListener("DOMContentLoaded",()=>{
    const body=document.getElementById("body");
    const btn=document.getElementById("themeBtn");

    if(localStorage.getItem("theme")==="dark"){
        body.classList.add("dark");
    }

    btn.onclick=()=>{
        body.classList.toggle("dark");
        localStorage.setItem("theme",
        body.classList.contains("dark")?"dark":"light");
    };
});
