window.addEventListener("load", () => {
    console.log("DLS STORE");
});

document.querySelectorAll(".card button").forEach(button => {
    button.addEventListener("click", function () {
        window.open("https://t.me/Parsal13", "_blank");
    });
});

document.querySelector(".btn").addEventListener("click", function(e){
    e.preventDefault();
    window.open("https://t.me/Parsal13", "_blank");
});
