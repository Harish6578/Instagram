document.getElementById("editBtn").addEventListener("click", () => {
    alert("Edit Profile Clicked ✅");
});

document.getElementById("shareBtn").addEventListener("click", () => {
    alert("Profile Link Copied ✅");
});

// Bottom Navigation Active Toggle
const navIcons = document.querySelectorAll(".nav-icon");
navIcons.forEach(icon => {
    icon.addEventListener("click", () => {
        navIcons.forEach(i => i.classList.remove("active"));
        icon.classList.add("active");
    });
});

// Optional Post Counter Animation
let count = 0;
const finalCount = 61;
const counter = setInterval(() => {
    if(count >= finalCount) clearInterval(counter);
    document.getElementById("postCount").innerText = count;
    count++;
}, 20);