document.addEventListener("DOMContentLoaded", function() {

    // FACTS DATABASE
    const facts = [
        "CASE-01: subject tends to raige bait when I am already overstimulated.",
        "CASE-02: subject is a loveable human being.",
        "CASE-03: subject is a ride or die buddy to his closed ones.",
        "CASE-04: subject makes extremely terrible jokes",
        "CASE-05: subject is obessed with candies",
        "CASE-06: subject is smater than he lets on.",
        "CASE-07: subject is a a total gossiper but denies it.",
        "CASE-08: subject is over-friendly with girls even though he bagged a baddie.",
        "CASE-09: subject thinks his rape face is seductive.",
        "CASE-10: subject is impatient when it comes to gifts."
    ];

    let index = 0;

    const factBox = document.getElementById("fact-box");
    const nextBtn = document.getElementById("next-fact");

    // INIT LOAD
    factBox.innerText = facts[0];

    // ON CLICK → NEXT FACT WITH ANIMATION
    nextBtn.addEventListener("click", () => {
        factBox.classList.add("flip");

        setTimeout(() => {
            index = (index + 1) % facts.length;
            factBox.innerText = facts[index];
            factBox.classList.remove("flip");
        }, 400);
    });

});

