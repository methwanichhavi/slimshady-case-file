// MEMORY LANE – SCATTER & RESTACK TOGGLE

window.onload = function () {
    const photos = document.querySelectorAll(".polaroid");
    const stack = document.getElementById("stack");
    let scattered = false;

    // PRE-DEFINED SAFE ZONES (no overlap)
    const zones = [
        { x: 10, y: 10 }, { x: 30, y: 12 }, { x: 50, y: 10 },
        { x: 70, y: 12 }, { x: 85, y: 18 },

        { x: 15, y: 45 }, { x: 35, y: 48 }, { x: 55, y: 45 },
        { x: 75, y: 50 }, { x: 90, y: 55 },

        { x: 25, y: 75 }, { x: 55, y: 72 }
    ];

    // INITIAL STACK POSITION (middle)
    function stackPhotos() {
        photos.forEach((p) => {
            p.style.left = "50%";
            p.style.top = "50%";
            p.style.transform = "translate(-50%, -50%) rotate(0deg)";
        });
        scattered = false;
    }

    // SCATTER TO DIFFERENT ZONES
    function scatterPhotos() {
        photos.forEach((photo, i) => {
            const zone = zones[i % zones.length];
            const rot = Math.random() * 40 - 20; // random tilt
            photo.style.left = zone.x + "vw";
            photo.style.top = zone.y + "vh";
            photo.style.transform = `translate(-50%, -50%) rotate(${rot}deg)`;
        });
        scattered = true;
    }

    // INITIAL STACK
    stackPhotos();

    // FIRST CLICK = SCATTER
    stack.addEventListener("click", () => {
        if (!scattered) scatterPhotos();
    });

    // CLICK ANY PHOTO TO RESTACK
    photos.forEach((photo) => {
        photo.addEventListener("click", () => {
            if (scattered) {
                stackPhotos();
            }
        });
    });
};

