/* =========================================
   BECKMANS JULMARKNAD 2026
========================================== */

projects["julmarknad"] = [

    /* 01. MAIN VIDEO */

    {
        type: "video",
        src: "videos/julmarknad26.mp4",

        align: "center",
        y: 50,
        width: 45,

        autoplay: true,
        loop: true,
        muted: true,
        controls: false
    },


    /* 02. CREDITS */

    {
        type: "text",
        text: "Gjord med Ella McLaren Poulter & Liv Karlsson",

        belowImages: true,
        project: "julmarknad",

        align: "center",
        width: 90,
        gap: 15,

        fontFamily: "var(--font-family)",
        fontSize: "13px",
        fontWeight: "200",
        textAlign: "center",
        color: "#000000"
    }

];