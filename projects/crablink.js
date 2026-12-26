/* =========================================
   CRABLINK
========================================== */

projects["crablink"] = [

    /* 01. MAIN VIDEO */

    {
        type: "video",
        src: "videos/crablink.mp4",

        align: "center",
        y: 50,
        width: 65
    },


    /* 02. CREDITS */

    {
        type: "text",
        text: "Year: 2026",

        belowImages: true,
        project: "crablink",

        align: "center",
        width: 90,
        gap: 15,

        fontFamily: "var(--font-family)",
        fontSize: "13px",
        fontWeight: "200",
        textAlign: "center",
        color: "#000000"
    },


    /* 03. SOUND */

    {
        type: "text",
        text: "Sound: August Lekander",

        belowImages: true,
        project: "crablink",

        align: "center",
        width: 90,
        gap: 5,

        fontFamily: "var(--font-family)",
        fontSize: "13px",
        fontWeight: "200",
        textAlign: "center",
        color: "#000000"
    }

];