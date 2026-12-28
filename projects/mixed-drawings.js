/* =========================================
   MIXED DRAWINGS
========================================== */

projects["mixed-drawings"] = [

    {
        type: "image",
        src: "photos/affischkjell.webp",
        x: 6,
        y: 40,
        width: 24
    },

    {
        type: "image",
        src: "photos/tradlampa.webp",
        x: 74,
        y: 40,
        width: 22
    },

    {
        type: "image",
        src: "photos/IMG_1524.webp",
        x: 5,
        y: 40,
        width: 30
    },

    {
        type: "image",
        src: "photos/IMG_1525.webp",
        x: 35,
        y: 40,
        width: 30
    },

    {
        type: "image",
        src: "photos/IMG_1526.webp",
        x: 65,
        y: 40,
        width: 30
    },

    {
        type: "image",
        src: "photos/bomba.webp",
        x: 31,
        y: 40,
        width: 57
    },

    {
        type: "image",
        src: "photos/brain.webp",
        x: 38,
        y: 40,
        width: 30
    }

];


/* =========================================
   02. COLLAGE POSITIONS
========================================== */

const mixedDrawingPositions = [

    ["affischkjell.webp", 6, 3, -5],
    ["tradlampa.webp", 74, 5, 5],

    ["IMG_1524.webp", 5, 44, 0],
    ["IMG_1525.webp", 35, 44, 0],
    ["IMG_1526.webp", 65, 44, 0],

    ["bomba.webp", 31, 69, 3],

    ["brain.webp", 38, 8, 4]

];

const mixedDrawingItems = new Map();


/* =========================================
   03. RESPONSIVE LAYOUT
========================================== */

function updateMixedDrawingsLayout() {

    const collageWidth = projectContent.clientWidth;
    const startY = window.innerHeight * 0.35;

    mixedDrawingItems.forEach((position, item) => {

        item.style.left = position.x + "%";

        item.style.top =
            startY + collageWidth * position.y / 100 + "px";

        item.style.width = position.width + "%";

    });

    updatePageHeight();

}


/* =========================================
   04. DRAG AND RESIZE
========================================== */

function makeMixedDrawingDraggable(item, position) {

    const image = item.querySelector("img");

    let action = null;

    let savedLayer = Number(item.style.zIndex) || 0;


    /* BRING IMAGE TO FRONT */

    function bringToFront() {

        savedLayer = ++highestLayer;

        item.style.zIndex = savedLayer;

        mixedDrawingItems.forEach((data, otherItem) => {

            otherItem.classList.remove("mixed-selected");

        });

        item.classList.add("mixed-selected");

    }

    item.addEventListener("pointerleave", () => {

        item.style.zIndex = savedLayer;

    });


    /* START DRAGGING OR RESIZING */

    item.addEventListener("pointerdown", event => {

        if (event.button !== 0 || action) return;

        event.preventDefault();

        bringToFront();

        const handle = event.target.closest(
            ".mixed-resize-handle"
        );

        action = {

            pointerId: event.pointerId,

            mode: handle ? "resize" : "drag",

            corner: handle ? handle.dataset.corner : null,

            startX: event.clientX,
            startY: event.clientY,

            originalX: position.x,
            originalY: position.y,
            originalWidth: position.width,

            pixelWidth: item.offsetWidth,
            pixelHeight: item.offsetHeight,

            collageWidth: projectContent.clientWidth,

            rotation: position.rotation * Math.PI / 180

        };

        item.setPointerCapture(event.pointerId);

        item.classList.add(
            handle ? "mixed-resizing" : "mixed-dragging"
        );

    });


    /* MOVE OR RESIZE DRAWING */

    item.addEventListener("pointermove", event => {

        if (!action || event.pointerId !== action.pointerId) return;

        const dx = event.clientX - action.startX;
        const dy = event.clientY - action.startY;

        const cw = action.collageWidth;


        /* DRAG IMAGE */

        if (action.mode === "drag") {

            position.x = Math.max(
                0,
                Math.min(
                    100 - position.width,
                    action.originalX + dx / cw * 100
                )
            );

            position.y = Math.max(
                0,
                action.originalY + dy / cw * 100
            );

        }


        /* RESIZE IMAGE */

        if (action.mode === "resize") {

            const cos = Math.cos(action.rotation);
            const sin = Math.sin(action.rotation);

            const localX = dx * cos + dy * sin;
            const localY = -dx * sin + dy * cos;

            const sx = action.corner.includes("right")
                ? 1 : -1;

            const sy = action.corner.includes("bottom")
                ? 1 : -1;

            const w = action.pixelWidth;
            const h = action.pixelHeight;

            const scaleChange = (
                localX * sx * w +
                localY * sy * h
            ) / (w * w + h * h);

            const newWidth = Math.max(
                5,
                Math.min(
                    90,
                    action.originalWidth * (1 + scaleChange)
                )
            );

            const scale = newWidth / action.originalWidth;

            const dw = w * (scale - 1);
            const dh = h * (scale - 1);

            const shiftX = sx * dw / 2;
            const shiftY = sy * dh / 2;

            const rotatedX =
                shiftX * cos - shiftY * sin;

            const rotatedY =
                shiftX * sin + shiftY * cos;

            position.width = newWidth;

            position.x = Math.max(
                0,
                Math.min(
                    100 - newWidth,
                    action.originalX +
                    (rotatedX - dw / 2) / cw * 100
                )
            );

            position.y = Math.max(
                0,
                action.originalY +
                (rotatedY - dh / 2) / cw * 100
            );

        }

        updateMixedDrawingsLayout();

    });


    /* STOP DRAGGING OR RESIZING */

    function stopAction(event) {

        if (!action || event.pointerId !== action.pointerId) return;

        action = null;

        item.classList.remove("mixed-dragging");
        item.classList.remove("mixed-resizing");

        item.style.zIndex = savedLayer;

    }

    item.addEventListener("pointerup", stopAction);
    item.addEventListener("pointercancel", stopAction);
    item.addEventListener("lostpointercapture", stopAction);


    /* DISABLE FULLSCREEN IMAGE VIEWER */

    image.addEventListener("click", event => {

        event.preventDefault();
        event.stopImmediatePropagation();

    }, true);

    image.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            event.stopImmediatePropagation();

            bringToFront();

        }

    }, true);


    /* CREATE FOUR CORNER HANDLES */

    const corners = [

        "top-left",
        "top-right",
        "bottom-left",
        "bottom-right"

    ];

    corners.forEach(corner => {

        const handle = document.createElement("div");

        handle.className =
            "mixed-resize-handle " + corner;

        handle.dataset.corner = corner;

        item.appendChild(handle);

    });

}


/* =========================================
   05. INITIALIZE COLLAGE
========================================== */

const mixedDrawingsObserver = new MutationObserver(() => {

    mixedDrawingItems.forEach((position, item) => {

        if (!item.isConnected) {

            mixedDrawingItems.delete(item);

        }

    });

    mixedDrawingPositions.forEach(([filename, x, y, rotation]) => {

        const item = projectContent.querySelector(
            `.project-item:has(img[src="photos/${filename}"])`
        );

        if (!item || mixedDrawingItems.has(item)) return;

        const position = {

            x,
            y,
            rotation,

            width: parseFloat(item.style.width)

        };

        mixedDrawingItems.set(item, position);

        item.classList.add("mixed-drawing");

        item.style.rotate = rotation + "deg";

        makeMixedDrawingDraggable(item, position);

    });

    if (mixedDrawingItems.size > 0) {

        updateMixedDrawingsLayout();

    }

});

mixedDrawingsObserver.observe(projectContent, {

    childList: true

});


/* =========================================
   06. AUTOMATIC RESIZING
========================================== */

window.addEventListener("resize", () => {

    if (mixedDrawingItems.size > 0) {

        updateMixedDrawingsLayout();

    }

});


/* =========================================
   07. DRAWING STYLING
========================================== */

const mixedDrawingsStyle = document.createElement("style");

mixedDrawingsStyle.textContent = `

    .project-item.mixed-drawing,
    .project-item.mixed-drawing img {

        cursor: grab;

        touch-action: none;

        user-select: none;

        -webkit-user-drag: none;

    }


    .project-item.mixed-dragging,
    .project-item.mixed-dragging img {

        cursor: grabbing;

    }


    /* CORNER HANDLES */

    .mixed-resize-handle {

        position: absolute;

        width: 8px;
        height: 8px;

        background-color: #000000;

        border: 1px solid #FFFFFF;

        box-sizing: border-box;

        z-index: 10;

        opacity: 0;

        pointer-events: none;

        touch-action: none;

    }


    /* SHOW HANDLES */

    .mixed-drawing:hover .mixed-resize-handle,
    .mixed-drawing.mixed-selected .mixed-resize-handle,
    .mixed-drawing.mixed-resizing .mixed-resize-handle {

        opacity: 1;

        pointer-events: auto;

    }


    /* TOP LEFT */

    .mixed-resize-handle.top-left {

        top: -4px;
        left: -4px;

        cursor: nwse-resize;

    }


    /* TOP RIGHT */

    .mixed-resize-handle.top-right {

        top: -4px;
        right: -4px;

        cursor: nesw-resize;

    }


    /* BOTTOM LEFT */

    .mixed-resize-handle.bottom-left {

        bottom: -4px;
        left: -4px;

        cursor: nesw-resize;

    }


    /* BOTTOM RIGHT */

    .mixed-resize-handle.bottom-right {

        bottom: -4px;
        right: -4px;

        cursor: nwse-resize;

    }


    /* LARGER HANDLES ON TOUCH SCREENS */

    @media (pointer: coarse) {

        .mixed-resize-handle {

            width: 16px;
            height: 16px;

        }

    }

`;

document.head.appendChild(mixedDrawingsStyle);



/* =========================================
   08. INTERACTIVE DRAWING BACKGROUND
========================================== */

const mixedDrawingCanvas = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
);

mixedDrawingCanvas.classList.add("mixed-drawing-canvas");

let mixedCurrentLine = null;
let mixedDrawingPointer = null;


/* PENCIL CURSOR */

const mixedPencilCursor = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="28"
         height="28"
         viewBox="0 0 28 28">

        <path
            d="M2 26 L5 17 L20 2 L26 8 L11 23 Z"
            fill="white"
            stroke="black"
            stroke-width="1.5"
        />

        <path
            d="M2 26 L5 17 L11 23 Z"
            fill="black"
        />

        <path
            d="M17 5 L23 11"
            stroke="black"
            stroke-width="1.5"
        />

    </svg>
`;

mixedDrawingCanvas.style.cursor =
    `url("data:image/svg+xml,${encodeURIComponent(
        mixedPencilCursor
    )}") 2 26, crosshair`;


/* DRAWING SURFACE */

Object.assign(mixedDrawingCanvas.style, {

    position: "absolute",

    top: "0",
    left: "0",

    width: "100%",
    height: "100%",

    zIndex: "0",

    pointerEvents: "auto",

    touchAction: "none",

    userSelect: "none",

    overflow: "hidden"

});


/* GET PENCIL POSITION */

function getMixedDrawingPoint(event) {

    const point = mixedDrawingCanvas.createSVGPoint();

    point.x = event.clientX;
    point.y = event.clientY;

    return point.matrixTransform(
        mixedDrawingCanvas.getScreenCTM().inverse()
    );

}


/* START DRAWING */

mixedDrawingCanvas.addEventListener("pointerdown", event => {

    if (event.button !== 0) return;

    if (mixedDrawingPointer !== null) return;

    event.preventDefault();

    mixedDrawingPointer = event.pointerId;

    const point = getMixedDrawingPoint(event);

    mixedCurrentLine = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
    );

    mixedCurrentLine.setAttribute(
        "d",
        `M ${point.x} ${point.y}
         L ${point.x + 0.01} ${point.y}`
    );

    mixedCurrentLine.setAttribute("fill", "none");

    mixedCurrentLine.setAttribute("stroke", "#000000");

    mixedCurrentLine.setAttribute("stroke-width", "2");

    mixedCurrentLine.setAttribute("stroke-linecap", "round");

    mixedCurrentLine.setAttribute("stroke-linejoin", "round");

    mixedCurrentLine.setAttribute(
        "vector-effect",
        "non-scaling-stroke"
    );

    mixedDrawingCanvas.appendChild(mixedCurrentLine);

    mixedDrawingCanvas.setPointerCapture(event.pointerId);

});


/* CONTINUE DRAWING */

mixedDrawingCanvas.addEventListener("pointermove", event => {

    if (!mixedCurrentLine) return;

    if (event.pointerId !== mixedDrawingPointer) return;

    const point = getMixedDrawingPoint(event);

    const previousPath = mixedCurrentLine.getAttribute("d");

    mixedCurrentLine.setAttribute(

        "d",

        previousPath + ` L ${point.x} ${point.y}`

    );

});


/* STOP DRAWING */

function stopMixedDrawing(event) {

    if (event.pointerId !== mixedDrawingPointer) return;

    mixedCurrentLine = null;

    mixedDrawingPointer = null;

}

mixedDrawingCanvas.addEventListener(
    "pointerup",
    stopMixedDrawing
);

mixedDrawingCanvas.addEventListener(
    "pointercancel",
    stopMixedDrawing
);

mixedDrawingCanvas.addEventListener(
    "lostpointercapture",
    stopMixedDrawing
);


/* =========================================
   09. RESPONSIVE DRAWING SURFACE
========================================== */

function resizeMixedDrawingCanvas() {

    if (!mixedDrawingCanvas.isConnected) return;

    const width = projectContent.clientWidth;

    const height = projectContent.clientHeight;

    if (!width || !height) return;

    mixedDrawingCanvas.setAttribute(

        "viewBox",

        `0 0 1000 ${height / width * 1000}`

    );

}

const mixedCanvasResizeObserver = new ResizeObserver(

    resizeMixedDrawingCanvas

);


/* =========================================
   10. OPEN AND RESET DRAWING SURFACE
========================================== */

const mixedCanvasProjectObserver = new MutationObserver(() => {

    const mixedProjectIsOpen =

        projectContent.querySelector(".mixed-drawing");

    if (mixedProjectIsOpen) {

        if (!mixedDrawingCanvas.isConnected) {

            mixedDrawingCanvas.replaceChildren();

            projectContent.prepend(mixedDrawingCanvas);

            mixedCanvasResizeObserver.observe(projectContent);

            resizeMixedDrawingCanvas();

        }

    } else {

        mixedCanvasResizeObserver.disconnect();

        mixedDrawingCanvas.remove();

        mixedDrawingCanvas.replaceChildren();

        mixedCurrentLine = null;

        mixedDrawingPointer = null;

    }

});

mixedCanvasProjectObserver.observe(projectContent, {

    childList: true

});