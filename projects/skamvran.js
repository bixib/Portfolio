/* =========================================
   SKAMVRÅN
========================================== */

projects["skamvran"] = [

    /* 01. MAIN IMAGE */

    {
        type: "image",
        src: "photos/skam.webp",

        align: "center",
        y: 40,

        width: 60
    },


    /* 02. INTRODUCTION */

    {
        type: "text",
        text: "En sittmöbel inspirerad av skolan och tiden på högstadiet.",

        belowImages: true,
        project: "skamvran",

        align: "center",
        width: 60,

        gap: 25,

        fontFamily: "var(--font-family)",
        fontSize: "16px",
        fontWeight: "700",
        textAlign: "center",
        color: "#000000"
    },


    /* 03. PROJECT DESCRIPTION */

    {
        type: "text",
        text: `Under en två veckor lång möbeldesignkurs fick vi i uppgift att skapa en sittmöbel baserad på ett personligt minne. Jag valde att koppla mitt projekt till skolan genom att utforma en sittmöbel för ett hörn – en samtida tolkning av den traditionella ”skamvrån”. Möbeln är inte bara en fysisk plats utan också en symbol för den osäkerhet och de sociala spelregler som präglade högstadietiden. En tid där hierarkier och sociala roller oftast kändes tydliga. Möbeln täcktes sedan av klotter, vilket jag bjöd in andra att bidra till. Klottret fungerar som en protest mot skolans fyrkantiga system och erbjuder en plats för uttryck och kommunikation – en hyllning till alla klottrade skolbänkar runt om i världen. Genom projektet ville jag utforska spänningen mellan auktoritet och kreativitet, struktur och uppror.`,

        belowImages: true,
        project: "skamvran",

        align: "center",
        width: 60,

        gap: 15,

        fontFamily: "var(--font-family)",
        fontSize: "14px",
        fontWeight: "200",
        textAlign: "center",
        color: "#000000"
    }

];


/* =========================================
   PENCILS
========================================== */

projects["skamvran"].push(

    /* VÄNSTER — ÖVERST */

    {
        type: "image",
        src: "photos/penna.webp",
        x: 5,
        y: 40,
        width: 10
    },

    /* VÄNSTER — MITTEN */

    {
        type: "image",
        src: "photos/penna.webp",
        x: 5,
        y: 70,
        width: 10
    },

    /* VÄNSTER — NEDERST */

    {
        type: "image",
        src: "photos/penna.webp",
        x: 5,
        y: 100,
        width: 10
    },

    /* HÖGER — ÖVERST */

    {
        type: "image",
        src: "photos/penna.webp",
        x: 85,
        y: 40,
        width: 10
    },

    /* HÖGER — MITTEN */

    {
        type: "image",
        src: "photos/penna.webp",
        x: 85,
        y: 70,
        width: 10
    },

    /* HÖGER — NEDERST */

    {
        type: "image",
        src: "photos/penna.webp",
        x: 85,
        y: 100,
        width: 10
    }

);


/* =========================================
   MIRROR RIGHT PENCILS & RESPONSIVE TEXT
========================================== */

const skamvranStyle = document.createElement("style");

skamvranStyle.textContent = `

    /* MIRROR RIGHT PENCILS */

    .project-item[style*="left: 85%"] img[src="photos/penna.webp"] {

        transform: scaleX(-1);

    }


    /* KEEP TEXT WITHIN IMAGE WIDTH */

    .project-item.auto-below[data-project="skamvran"] {

        box-sizing: border-box;
        overflow-wrap: anywhere;
        white-space: normal;

    }

`;

document.head.appendChild(skamvranStyle);