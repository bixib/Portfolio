/* =========================================
   PSYKOPOMP
========================================== */

projects["psykopomp"] = [

    /* 01. THREE VASES */

    {
        type: "image",
        src: "photos/vas2.webp",
        x: 8,
        y: 45,
        width: 28
    },

    {
        type: "image",
        src: "photos/vas1.webp",
        x: 36,
        y: 45,
        width: 28
    },

    {
        type: "image",
        src: "photos/vas3.webp",
        x: 64,
        y: 45,
        width: 28
    },


    /* 02. FOUR BIRDS ABOVE */

    {
        type: "image",
        src: "gif/fly.gif",
        x: 10,
        y: 35,
        width: 20
    },

    {
        type: "image",
        src: "gif/fly.gif",
        x: 30,
        y: 35,
        width: 20
    },

    {
        type: "image",
        src: "gif/fly.gif",
        x: 50,
        y: 35,
        width: 20
    },

    {
        type: "image",
        src: "gif/fly.gif",
        x: 70,
        y: 35,
        width: 20
    },


    /* 03. FOUR BIRDS BELOW */

    {
        type: "image",
        src: "gif/fly.gif",
        x: 10,
        y: 85,
        width: 20
    },

    {
        type: "image",
        src: "gif/fly.gif",
        x: 30,
        y: 85,
        width: 20
    },

    {
        type: "image",
        src: "gif/fly.gif",
        x: 50,
        y: 85,
        width: 20
    },

    {
        type: "image",
        src: "gif/fly.gif",
        x: 70,
        y: 85,
        width: 20
    }

];


/* =========================================
   04. RESPONSIVE COMPOSITION
========================================== */

function updatePsykopompLayout() {

    const items = openProjects.get("psykopomp");

    if (!items) return;

    const width = projectContent.clientWidth;
    const startY = window.innerHeight * 0.35;


    /* DISTANCE BETWEEN ROWS */

    const gapTop = width * -0.10;
    const gapBottom = width * -0.02;


    const vases = items.slice(0, 3);
    const topBirds = items.slice(3, 7);
    const bottomBirds = items.slice(7, 11);


    /* TOP BIRD ROW */

    topBirds.forEach(item => {

        item.style.top = startY + "px";

    });

    const topBirdsBottom = Math.max(

        ...topBirds.map(item =>

            item.offsetTop + item.offsetHeight

        )

    );


    /* THREE VASES */

    vases.forEach(item => {

        item.style.top =
            topBirdsBottom + gapTop + "px";

    });

    const vasesBottom = Math.max(

        ...vases.map(item =>

            item.offsetTop + item.offsetHeight

        )

    );


    /* BOTTOM BIRD ROW */

    bottomBirds.forEach(item => {

        item.style.top =
            vasesBottom + gapBottom + "px";

    });

    updatePageHeight();

}


/* =========================================
   05. AUTOMATIC RESIZING
========================================== */

const psykopompResizeObserver = new ResizeObserver(

    updatePsykopompLayout

);

const psykopompObserver = new MutationObserver(() => {

    psykopompResizeObserver.disconnect();

    const items = openProjects.get("psykopomp");

    if (!items) return;

    items.forEach(item => {

        psykopompResizeObserver.observe(item);

    });

    updatePsykopompLayout();

});

psykopompObserver.observe(projectContent, {

    childList: true

});

window.addEventListener("resize", updatePsykopompLayout);


/* =========================================
   06. BIRD STYLING
========================================== */

const psykopompStyle = document.createElement("style");

psykopompStyle.textContent = `

    .project-item:has(img[src="gif/fly.gif"]) {

        pointer-events: none;
        rotate: 0deg;

    }

    .project-item:has(img[src="gif/fly.gif"]) img {

        pointer-events: none;

    }

`;

document.head.appendChild(psykopompStyle);


/* =========================================
   07. DISABLE HOVER LAYERING
========================================== */

const psykopompHoverStyle = document.createElement("style");

psykopompHoverStyle.textContent = `

    .project-item:has(img[src="photos/vas1.webp"]),
    .project-item:has(img[src="photos/vas2.webp"]),
    .project-item:has(img[src="photos/vas3.webp"]) {

        z-index: 1 !important;

    }

    .project-item:has(img[src="gif/fly.gif"]) {

        z-index: 2 !important;

    }

`;

document.head.appendChild(psykopompHoverStyle);