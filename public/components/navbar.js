const navbar = document.getElementById("navbar");
const buttons = ["Home", "Create"];
const links = ["index.html", "#"];
const list = [];

for (let a = 0; a < buttons.length; a++){
    list.push(`<li><a href="${links[a]}">${buttons[a]}</a></li>`);
}

navbar.innerHTML = `<nav><ul><img src="/assets/logo.png" alt="Logo" />${list.join("")}</ul></nav>`;

for (let b = 0; b < buttons.length; b++){
    if (location.pathname.split("/").pop() === links[b]) {
        document.querySelector(`a[href="${links[b]}"]`).classList.add("active");
    }
}