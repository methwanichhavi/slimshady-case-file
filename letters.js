document.addEventListener("DOMContentLoaded", () => {

    // Each envelope’s message
    const letters = [
        "Happy birthday ayu, I've known you since we were little children and I'm glad we stayed together all this while, you're a brother for life and i miss you but I find you in little parts of my daily life always so it's alright. See you soon. Love you😘~ Arjun",
        "Happy Birthday my travis scott finally not a teenager anymore(welcome to unc category) have a less eventful year pls and see you in Sydney👊🏻~ Kunwar",
        "Happy birthday hottie🔥🔥...bhai finally 20 years ka hogaya...Kuch karne se pehle ab sochna shuru kardein...Have fun bhai🎊 Buddha👴👴~Hisham",
        "Letter 4 content goes here...",
        "Letter 5 content goes here...",
        "Letter 6 content goes here...",
        "Letter 7 content goes here..."
    ];

    const envelopes = document.querySelectorAll(".envelope");
    const modal = document.getElementById("letter-modal");
    const modalText = document.getElementById("letter-text");
    const closeBtn = document.getElementById("close-letter");

    // CLICK ENVELOPE → OPEN LETTER
    envelopes.forEach((env, index) => {
        env.addEventListener("click", () => {
            env.classList.add("open");

            setTimeout(() => {
                modalText.innerText = letters[index];
                modal.style.display = "block";
            }, 600); // delay matches animation
        });
    });

    // CLOSE LETTER
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";

        // Reset animation so envelope can open again
        envelopes.forEach(env => env.classList.remove("open"));
    });
});
