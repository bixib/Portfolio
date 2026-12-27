

/* =========================================
   FRÅN PUNKT A TILL PUNKT B
========================================== */

projects["punkt-a"] = [


    /* 01. PUNKT A */

    {
        type: "image",
        src: "punkt A/punktA.webp",

        x: 2,
        y: 48,
        width: 20
    },


    /* 02. BOKSTÄVER */

    {
        type: "image",
        src: "punkt A/bokstaver.webp",

        align: "center",

        y: 44,
        width: 50,
        gap: 10
    },


    /* 03. SLUTSATS */

    {
        type: "image",
        src: "punkt A/slutsats.webp",

        x: 78,
        y: 48,
        width: 20
    },


    /* 04. PROJECT DESCRIPTION */

    {
        type: "text",

        text: `Varje dag pendlar jag mellan Tensta och Aga, två platser som är olika på många sätt. Tensta är ett bostadsområde där människor har sina hem och familjer. Barn leker på gårdarna, folk handlar på den lokala mataffären och man ser skyltar för frisörer, klädbutiker och föreningar. Uppbyggd av och för dom som lever där. Aga är en plats med kontor, skolor och industriområden. Det känns strukturerat, men också mer tomt och stilla. Det är också två områden med olika förutsättningar, både socialt och ekonomiskt. Jag ville se om man kunde fånga dessa skillnader och porträttera platserna med endast typografi. Finns det någon signifikant förändring i typografin efter bara en 40 minuters lång tunnelbaneresa? För att undersöka detta har jag samlat bokstäver från Tensta och Aga och sedan gjort två olika alfabet av bokstäverna jag hittat.`,

        belowImages: true,
        project: "punkt-a",

        align: "center",

        width: 85,
        maxWidth: 650,

        gap: 50,

        fontFamily: "var(--font-family)",
        fontSize: "13px",
        fontWeight: "200",
        textAlign: "center",
        color: "#000000"
    },


    /* 05. TENSTA TITLE */

    {
        type: "text",
        text: "Tensta",

        belowImages: true,
        project: "punkt-a",

        align: "center",
        width: 100,

        gap: 60,

        fontFamily: "var(--font-family)",
        fontSize: "30px",
        fontWeight: "700",
        textAlign: "center",
        color: "#000000"
    },


    /* 06. TENSTA GRID — ROW 1 */

    {
        type: "filmstrip",

        belowImages: true,
        project: "punkt-a",

        align: "center",
        width: 100,

        gap: 20,

        images: [

            "punkt A/store.webp",
            "punkt A/saturday.webp",
            "punkt A/brush.webp",
            "punkt A/dentist.webp"

        ]
    },


    /* 07. TENSTA GRID — ROW 2 */

    {
        type: "filmstrip",

        belowImages: true,
        project: "punkt-a",

        align: "center",
        width: 100,

        gap: 0,

        images: [

            "punkt A/kemtvatt.webp",
            "punkt A/candy.webp",
            "punkt A/livs.webp",
            "punkt A/kebab.webp"

        ]
    },


    /* 08. AGA TITLE */

    {
        type: "text",
        text: "Aga",

        belowImages: true,
        project: "punkt-a",

        align: "center",
        width: 100,

        gap: 60,

        fontFamily: "var(--font-family)",
        fontSize: "30px",
        fontWeight: "700",
        textAlign: "center",
        color: "#000000"
    },


    /* 09. AGA GRID — ROW 1 */

    {
        type: "filmstrip",

        belowImages: true,
        project: "punkt-a",

        align: "center",
        width: 100,

        gap: 20,

        images: [

            "punkt A/tegel.webp",
            "punkt A/sani.webp",
            "punkt A/aga.webp",
            "punkt A/lvx.webp"

        ]
    },


    /* 10. AGA GRID — ROW 2 */

    {
        type: "filmstrip",

        belowImages: true,
        project: "punkt-a",

        align: "center",
        width: 100,

        gap: 0,

        images: [

            "punkt A/gul.webp",
            "punkt A/el.webp",
            "punkt A/femti.webp",
            "punkt A/fin.webp"

        ]
    },


    /* 11. YEAR */

    {
        type: "text",
        text: "2026",

        belowImages: true,
        project: "punkt-a",

        align: "center",
        width: 80,

        gap: 30,

        fontFamily: "var(--font-family)",
        fontSize: "13px",
        fontWeight: "200",
        textAlign: "center",
        color: "#000000"
    }

];
