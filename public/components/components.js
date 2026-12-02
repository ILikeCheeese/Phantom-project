function createFooter() {
    const footer = document.getElementById("footer");
    const buttons = ["Home", "Create"];
    const links = ["index.html", "#"];
    const list = [];

    for (let a = 0; a < buttons.length; a++){
        list.push(`<li><a href="${links[a]}">${buttons[a]}</a></li>`);
    }
    footer.innerHTML = `<ul>${list.join("")}</ul>`;
}

function createNavbar() {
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
}

function createHero() {
    const hero = document.getElementById("hero");
    const heroContent = ["/assets/hero1.png", "/assets/hero2.png", "/assets/hero3.png"];
    const heroText = ["Welcome to Phantom", "Create Your Own Adventure", "Join the Community"];
    const herobuttons = ["Get Started"];
    const herolinks = ["/create.html"];
    const herodelay = 3000; // 3 seconds

    let currentIndex = 0;

    function changeHero() {
        heroanimation();
        hero.style.backgroundImage = `url(${heroContent[currentIndex]})`;
        hero.innerHTML = `<div class="hero-dark-left-text-panel"><div class="hero-text"><h1>${heroText[currentIndex]}</h1><a href="${herolinks[0]}" class="hero-button">${herobuttons[0]}</a></div></div>`;
        currentIndex = (currentIndex + 1) % heroContent.length;
    }

    function heroanimation() {
        hero.classList.add("hero-slide-in");
    }

    changeHero(); // Initial call to set the first hero content

    setInterval(changeHero, herodelay);
}

createFooter();
createNavbar();
createHero();