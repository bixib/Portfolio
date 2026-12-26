/* =========================================
   IF I CAN DREAM
========================================== */

projects["if-i-can-dream"] = [

    /* 01. MAGAZINE */

    {
        type: "magazine",

        align: "center",
        layout: "stack",
        width: 90,
        maxWidth: 1400,

        folder: "if-i-can-dream",
        pageCount: 16
    }

];


/* =========================================
   02. MAGAZINE FUNCTION
========================================== */

function createMagazine(data) {

    const magazine = document.createElement("div");
    magazine.className = "magazine";

    const book = document.createElement("div");
    book.className = "magazine-book";

    const previous = document.createElement("button");
    previous.className = "magazine-arrow";
    previous.textContent = "←";
    previous.setAttribute("aria-label", "Previous spread");

    const next = document.createElement("button");
    next.className = "magazine-arrow";
    next.textContent = "→";
    next.setAttribute("aria-label", "Next spread");


    /* 03. PAGE ORDER */

    const spreads = [[1]];

    for (let i = 2; i < data.pageCount; i += 2) {
        spreads.push([i, i + 1]);
    }

    spreads.push([data.pageCount]);

    let currentSpread = 0;


    /* PAGE NUMBERS */

    const pageNumber = document.createElement("div");
    pageNumber.className = "magazine-page-number";


    /* 04. DISPLAY PAGES */

    function renderSpread() {

        book.replaceChildren();

        spreads[currentSpread].forEach(pageNumber => {

            const page = document.createElement("img");

            const number = String(pageNumber).padStart(2, "0");

            page.src = `${data.folder}/page-${number}.webp`;
            page.alt = `Page ${pageNumber}`;
            page.draggable = false;

            book.appendChild(page);

        });

        previous.disabled = currentSpread === 0;

        next.disabled =
            currentSpread === spreads.length - 1;


        /* UPDATE PAGE NUMBERS */

        const currentPages = spreads[currentSpread];

        pageNumber.textContent =
            currentPages.join("–") + " / " + data.pageCount;

    }


    /* 05. TURN PAGES */

    previous.addEventListener("click", () => {

        if (currentSpread > 0) {
            currentSpread--;
            renderSpread();
        }

    });

    next.addEventListener("click", () => {

        if (currentSpread < spreads.length - 1) {
            currentSpread++;
            renderSpread();
        }

    });


    /* 06. ASSEMBLE MAGAZINE */

    magazine.append(previous, book, next);

    const wrapper = document.createElement("div");

    wrapper.append(magazine, pageNumber);

    renderSpread();

    return wrapper;

}


/* =========================================
   07. MAGAZINE STYLING
========================================== */

const magazineStyle = document.createElement("style");

magazineStyle.textContent = `

    .magazine {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(8px, 2vw, 30px);
        width: 100%;
    }

    .magazine-book {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0;
        flex: 1;
        min-width: 0;
    }

    .magazine-book img {
        display: block;
        width: 50%;
        height: auto;
        aspect-ratio: 819.213 / 1077.17;
        object-fit: contain;
        margin: 0;
        padding: 0;
        border: none;
        box-shadow: none;
        border-radius: 0;
        cursor: default;
        pointer-events: none;
    }

    .magazine-arrow {
        background: transparent;
        border: none;
        color: #000000;
        font-family: Arial, sans-serif;
        font-size: clamp(22px, 3vw, 40px);
        font-weight: 400;
        padding: 0;
        flex-shrink: 0;
        cursor: pointer;
    }

    .magazine-arrow:disabled {
        visibility: hidden;
        pointer-events: none;
    }


    /* PAGE NUMBERS */

    .magazine-page-number {

        font-family: var(--font-family);
        font-size: 13px;
        font-weight: 200;

        text-align: center;
        letter-spacing: 0;
        line-height: 1.5;

        margin-top: 15px;

        color: #000000;

    }

`;

document.head.appendChild(magazineStyle);