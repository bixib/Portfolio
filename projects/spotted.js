/* =========================================
   SPOTTED
========================================== */

projects["spotted"] = [

    /* 01. MAIN VIDEO */

    {
        type: "video",
        src: "videos/spotted.mov",

        x: 75,
        y: 55,
        width: 15,

        autoplay: true,
        loop: true,
        muted: true,
        controls: false
    }

];


/* 02. VIDEO FRAME */

const spottedStyle = document.createElement("style");

spottedStyle.textContent = `
    .project-item video[src="videos/spotted.mov"] {

        border: 2px solid #000000;
        box-sizing: border-box;

    }
`;

document.head.appendChild(spottedStyle);