
/* =========================================
   RAW
========================================== */

projects["raw"] = [

    /* 01. MAIN IMAGE */

    {
        type: "image",
        src: "raw/raw5.webp",

        align: "center",
        layout: "stack",
        width: 50
    },


    /* 02. LEFT IMAGE */

    {
        type: "image",
        src: "raw/raw1.webp",

        x: 5,
        y: 90,
        width: 20
    },


    /* 03. CENTER VIDEO */

    {
        type: "video",
        src: "raw/raw(1).mp4",

        align: "center",
        y: 90,
        width: 30,

        autoplay: true,
        loop: true,
        muted: true,
        controls: false
    },


    /* 04. RIGHT IMAGE */

    {
        type: "image",
        src: "raw/raw4copy.webp",

        x: 75,
        y: 90,
        width: 20
    },


    /* 05. RAW LOGO */

    {
        type: "image",
        src: "raw/raw.webp",

        belowImages: true,
        project: "raw",

        align: "center",
        width: 13,
        gap: 60
    },


    /* 06. QUESTION */

    {
        type: "text",
        text: "“What is intimate to you?”",

        belowImages: true,
        project: "raw",

        align: "center",
        width: 90,
        gap: 30,

        fontFamily: "var(--font-family)",
        fontSize: "20px",
        fontWeight: "200",
        textAlign: "center"
    },


    /* 07. PROJECT DESCRIPTION */

    {
        type: "text",
        text: "RAW is a collection of previously unseen images submitted by friends in response to this question.",

        belowImages: true,
        project: "raw",

        align: "center",
        width: 90,
        gap: 25,

        fontFamily: "var(--font-family)",
        fontSize: "20px",
        fontWeight: "200",
        textAlign: "center"
    },


    /* 08. CREDITS */

    {
        type: "text",
        text: "Made together with Jade Brandt",

        belowImages: true,
        project: "raw",

        align: "center",
        width: 90,
        gap: 25,

        fontFamily: "var(--font-family)",
        fontSize: "20px",
        fontWeight: "200",
        textAlign: "center"
    }

];


/* =========================================
   09. RESPONSIVE IMAGE ROW
========================================== */

function updateRawLayout() {

    const mainImage = document.querySelector(
        '.project-item:has(img[src="raw/raw5.webp"])'
    );

    if (!mainImage) return;

    const items = document.querySelectorAll(
        ".project-content .project-item"
    );

    /* UPDATE MAIN IMAGE POSITION */

    updatePageHeight();


    /* SPACE BETWEEN MAIN IMAGE AND ROW */

    const rowTop =
        mainImage.offsetTop +
        mainImage.offsetHeight +
        40;


    /* POSITION ALL THREE ITEMS */

    [items[1], items[2], items[3]].forEach(item => {

        if (item) {
            item.style.top = rowTop + "px";
        }

    });


    /* UPDATE LOGO, TEXT AND PAGE HEIGHT */

    updatePageHeight();

}


/* =========================================
   10. AUTOMATIC RESIZING
========================================== */

const rawLayoutObserver = new ResizeObserver(
    updateRawLayout
);


const rawProjectObserver = new MutationObserver(() => {

    rawLayoutObserver.disconnect();

    const mainImage = document.querySelector(
        '.project-item:has(img[src="raw/raw5.webp"])'
    );

    if (mainImage) {

        const items = document.querySelectorAll(
            ".project-content .project-item"
        );

        items.forEach(item => {
            rawLayoutObserver.observe(item);
        });

        updateRawLayout();

    }

});


rawProjectObserver.observe(
    document.querySelector(".project-content"),
    { childList: true }
);


window.addEventListener(
    "resize",
    updateRawLayout
);
