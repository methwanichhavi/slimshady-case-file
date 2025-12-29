// =====================================
// DETECT CURRENT PAGE
// =====================================
const thisPage = window.location.pathname.split("/").pop();


// =====================================
// ONLY RUN PASSWORD + INTRO ON INDEX PAGE
// =====================================
if (thisPage === "index.html" || thisPage === "") {

    // If intro was played earlier in THIS session → skip password
    if (sessionStorage.getItem("introPlayed") === "true") {
        document.getElementById("password-screen").style.display = "none";
        document.getElementById("intro-overlay").style.display = "none";
        document.getElementById("homepage-real").style.display = "block";
        document.getElementById("main-content").style.display = "block";
    }

    // PASSWORD ENTER
    document.getElementById("enter-btn").addEventListener("click", function () {
        let pw = document.getElementById("password-input").value;

        if (pw === "ketchup") {
            document.getElementById("password-screen").style.display = "none";
            document.getElementById("main-content").style.display = "block";
            startIntro();
        } else {
            document.getElementById("error-message").innerText = "incorrect. try again.";
        }
    });

    // INTRO SEQUENCE
    function startIntro() {

        const intro = document.getElementById("intro-overlay");
        const access = document.getElementById("access-text");
        const video = document.getElementById("cctv-video");
        const smoke = document.getElementById("smoke-fade");
        const finalText = document.getElementById("intro-final-text");
        const home = document.getElementById("homepage-real");

        intro.style.display = "flex";

        // ACCESS GRANTED fade
        access.style.opacity = "1";

        setTimeout(() => {
            access.style.opacity = "0";

            // PLAY VIDEO
            video.style.opacity = "1";
            video.play();

            video.onended = () => {

                video.style.opacity = "0";

                setTimeout(() => {
                    smoke.style.opacity = "1";
                }, 300);

                setTimeout(() => {
                    finalText.style.opacity = "1";
                }, 1100);

                // SHOW REAL HOME PAGE
                setTimeout(() => {
                    intro.style.display = "none";
                    home.style.display = "block";

                    // Mark intro as completed
                    sessionStorage.setItem("introPlayed", "true");

                }, 2600);
            };

        }, 1000);
    }
}


// =====================================
// MENU SLIDE (RUNS ON ALL PAGES)
// =====================================
const menuBtn = document.getElementById("menu-button");
const sideMenu = document.getElementById("side-menu");
const mainContent = document.getElementById("main-content");

if (sideMenu) {
    sideMenu.style.left = "-260px";

    menuBtn.addEventListener("click", () => {
        const isOpen = sideMenu.style.left === "0px";
        sideMenu.style.left = isOpen ? "-260px" : "0px";

        if (mainContent) {
            mainContent.style.transform = isOpen ? "translateX(0px)" : "translateX(240px)";
        }
    });
}


// =====================================
// ABOUT DROPDOWN (RUNS ON ALL PAGES)
// =====================================
const aboutMenu = document.querySelector(".about");
if (aboutMenu) {
    aboutMenu.addEventListener("mouseover", () => {
        document.querySelector(".submenu").style.display = "block";
    });

    aboutMenu.addEventListener("mouseout", () => {
        document.querySelector(".submenu").style.display = "none";
    });
}
