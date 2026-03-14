const sidebar = document.getElementById("sidebar");
const outsideLogo = document.getElementById("outsideLogo");

sidebar.addEventListener("mouseenter", () => {
    outsideLogo.style.opacity = "0";
});

sidebar.addEventListener("mouseleave", () => {
    outsideLogo.style.opacity = "1";
});

