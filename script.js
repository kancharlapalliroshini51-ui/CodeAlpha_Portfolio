const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", function () {
    nav.classList.toggle("active");
});

document.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("active");
    });
});