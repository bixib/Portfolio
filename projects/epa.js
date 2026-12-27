
/* =========================================
   EPA
========================================== */

projects["epa"] = [


    /* 01. JUSTIFIED GRID */

    {
        type: "filmstrip",

        layout: "stack",
        width: 100,
        gap: 0,

        images: [

            "epa/epa1.webp",
            "epa/closeup.webp",
            "epa/tv.webp",
            "epa/Klotet18.webp"

        ]
    },


    /* 02. EPA LOGO */

    {
        type: "image",
        src: "epa/epaloggamindre.webp",

        layout: "stack",
        align: "center",

        width: 20,
        minWidth: 250,
        maxWidth: 600,

        gap: 30
    },


    /* 03. PROJECT DESCRIPTION */

    {
        type: "text",

        text: `EPA (Enhetsprisaktiebolaget) was a Swedish department store chain founded in 1930, known for its affordable everyday goods. The brand ceased to exist in 1978. During a five-week course at Beckmans College of Design, led by Simon Graf, we were given the task of creating a new visual identity for a Swedish brand that no longer exists. I chose EPA and developed a new visual identity, including a logotype, a custom typeface, merchandise and animations.`,

        layout: "stack",
        align: "center",

        width: 85,
        maxWidth: 650,

        gap: 30,

        fontFamily: "var(--font-family)",
        fontSize: "20px",
        fontWeight: "200",
        textAlign: "center",
        color: "#000000"
    },


    /* 04. SPECIMEN */

    {
        type: "image",
        src: "epa/specimenbixi_page-0001.webp",

        layout: "stack",
        align: "center",

        width: 90,
        maxWidth: 1000,

        gap: 30
    },

   /* 06. BANNER WALKWAY */

    {
        type: "image",
        src: "gif/banner.gif",

        layout: "stack",
        align: "center",

        width: 100,
        gap: 65
        
    }, 

    /* 05. KATARINAHISSEN */

    {
        type: "video",
        src: "videos/katarinahissen.mp4",

        layout: "stack",
        align: "center",

        width: 100,
        maxWidth: 1400,

        gap: 0,

        autoplay: true,
        loop: true,
        muted: true,
        controls: false
    },


    /* 06. BANNER WALKWAY */

    {
        type: "image",
        src: "gif/banner.gif",

        layout: "stack",
        align: "center",

        width: 100,
        gap: 0
        
    }

];
