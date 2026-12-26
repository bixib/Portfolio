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

            "EPA/epa1.jpeg",
            "EPA/closeup.jpeg",
            "EPA/tv.png",
            "EPA/Klotet18.jpg"

        ]
    },


    /* 02. EPA LOGO */

    {
        type: "image",
        src: "EPA/epaloggamindre.png",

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

        text: `blablalbashibihdiwdniwcwdcnewicehibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdcibihdiwdniwcwdc.`,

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
        src: "EPA/specimenbixi_page-0001.jpg",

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