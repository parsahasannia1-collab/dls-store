// تغییر تم و ذخیره کردن آن

const themeBtn = document.getElementById("themeBtn");

// اگر قبلاً تم روشن انتخاب شده باشد
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light");
    themeBtn.innerHTML = "☀️";
}else{
    themeBtn.innerHTML = "🌙";
}

// تغییر تم
themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        themeBtn.innerHTML="☀️";
        localStorage.setItem("theme","light");
    }else{
        themeBtn.innerHTML="🌙";
        localStorage.setItem("theme","dark");
    }

});

// دکمه های خرید
document.querySelectorAll(".card button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        window.open("https://t.me/Parsal13","_blank");

    });

});
