const themeBtn = document.getElementById("themeBtn");

if(themeBtn){
    themeBtn.onclick = function(){

        document.body.classList.toggle("light");

        if(document.body.classList.contains("light")){
            themeBtn.innerHTML="☀️";
        }else{
            themeBtn.innerHTML="🌙";
        }

    };
}

document.querySelectorAll(".card button").forEach(btn=>{
    btn.onclick=()=>{
        window.open("https://t.me/Parsal13","_blank");
    };
});
