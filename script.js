/* =========================================
   12A. PROJECT REGISTER
========================================== */

const projects = {

    "crablink": [],
    "skamvran": [],
    "walk": [],
    "oil-painting": [],
    "byssan-lull": [],
    "epa": [],
    "punkt-a": [],
    "psykopomp": [],
    "julmarknad": [],
    "raw": [],
    "visuals": [],
    "spotted": [],
    "lifecycle": [],
    "mixed-drawings": [],
    "if-i-can-dream": [],
    "dancing-gnome": []

};


/* =========================================
   12B. COLLAGE SETTINGS
========================================== */

const projectContent =
    document.querySelector(".project-content");

const projectLinks =
    document.querySelectorAll("[data-project]");

const openProjects = new Map();

let highestLayer = 0;


/* DANCING GNOME MUSIC */

const gnomeMusic = new Audio("music/gnome.mp3");

gnomeMusic.loop = true;

gnomeMusic.volume = 0.8;


/* AUTOMATIC PAGE HEIGHT */

function updatePageHeight() {

    /* AUTOMATIC RESPONSIVE SPACING */

    const stackedProjects = new Map();

    document.querySelectorAll(".stacked-item").forEach(item => {

        const project = item.dataset.layoutProject;

        let top = stackedProjects.get(project);

        if (top === undefined) {

            top = Math.max(
                window.innerHeight * 0.35,
                document.querySelector("nav.projects")
                    .getBoundingClientRect().bottom
                    + window.scrollY + 30
            );

        } else {

            top += Number(item.dataset.gap);

        }

        item.style.top = top + "px";

        stackedProjects.set(
            project,
            top + item.offsetHeight
        );

    });


    /* AUTOMATIC CONTENT PLACEMENT */

    document.querySelectorAll(".auto-below").forEach(item => {

        const projectItems = openProjects.get(item.dataset.project);

        if (!projectItems) return;

        const index = projectItems.indexOf(item);

        let lowestEdge = 0;

        projectItems.slice(0, index).forEach(previous => {

            lowestEdge = Math.max(
                lowestEdge,
                previous.offsetTop + previous.offsetHeight
            );

        });

        item.style.top =
            lowestEdge + Number(item.dataset.gap) + "px";

    });


    /* PREVENT PROJECTS FROM OVERLAPPING TITLES */

    const menuBottom =
        document.querySelector("nav.projects")
            .getBoundingClientRect().bottom + window.scrollY;

    const projectItems =
        document.querySelectorAll(".project-content .project-item");

    let projectOffset = 0;

    if (projectItems.length > 0) {

        const highestItem = Math.min(
            ...Array.from(projectItems, item => item.offsetTop)
        );

        projectOffset = Math.max(
            0,
            menuBottom + 30 - highestItem
        );

    }

    projectContent.style.top = projectOffset + "px";


    /* AUTOMATIC TOTAL PAGE HEIGHT */

    let bottom = Math.max(
        window.innerHeight,
        menuBottom
    );

    projectItems.forEach(item => {

        const itemBottom =
            item.offsetTop + item.offsetHeight + projectOffset;

        bottom = Math.max(bottom, itemBottom + 100);

    });

    projectContent.style.height =
        Math.max(0, bottom - projectOffset) + "px";

}


/* OBSERVE PROJECT ITEM SIZE */

const itemObserver = new ResizeObserver(updatePageHeight);

window.addEventListener("resize", updatePageHeight);


/* OBSERVE PROJECT MENU SIZE */

const menuObserver = new ResizeObserver(updatePageHeight);

menuObserver.observe(
    document.querySelector("nav.projects")
);


/* =========================================
   12C. OPEN AND CLOSE PROJECTS
========================================== */


/* PROJECT STATES */

let lockedProject = null;
let visibleProject = null;


/* SHOW PROJECT */

function showProject(projectName) {

    if (visibleProject === projectName) return;

    hideProject();

    const items = [];

    projects[projectName].forEach(data => {

        const item = createProjectItem(data, projectName);

        projectContent.appendChild(item);

        itemObserver.observe(item);

        items.push(item);

    });

    openProjects.set(projectName, items);

    visibleProject = projectName;

    updatePageHeight();

}


/* HIDE PROJECT */

function hideProject() {

    if (visibleProject === null) return;

    const items = openProjects.get(visibleProject) || [];

    items.forEach(item => {

        item.querySelectorAll("video").forEach(video => {

            video.pause();

        });

        itemObserver.unobserve(item);

        item.remove();

    });

    openProjects.delete(visibleProject);

    visibleProject = null;


    /* STOP GNOME PARTY */

    document.body.classList.remove("gnome-party");

    gnomeMusic.pause();

    gnomeMusic.currentTime = 0;

    updatePageHeight();

}


/* PROJECT INTERACTIONS */

projectLinks.forEach(link => {

    const projectName = link.dataset.project;

    link.setAttribute("aria-expanded", "false");


    /* CLICK — LOCK OR UNLOCK PROJECT */

    link.addEventListener("click", event => {

        event.preventDefault();


        /* UNLOCK CURRENT PROJECT */

        if (lockedProject === projectName) {

            lockedProject = null;

            hideProject();

            link.classList.remove("active");

            link.setAttribute("aria-expanded", "false");

            window.scrollTo(0, 0);

            return;

        }


        /* SWITCH TO ANOTHER PROJECT */

        if (lockedProject !== null) {

            hideProject();

            projectLinks.forEach(otherLink => {

                otherLink.classList.remove("active");

                otherLink.setAttribute("aria-expanded", "false");

            });

            lockedProject = null;

            window.scrollTo(0, 0);

        }


        /* LOCK SELECTED PROJECT */

        showProject(projectName);

        lockedProject = projectName;

        link.classList.add("active");

        link.setAttribute("aria-expanded", "true");


        /* START GNOME PARTY */

        if (projectName === "dancing-gnome") {

            document.body.classList.add("gnome-party");

            gnomeMusic.currentTime = 0;

            gnomeMusic.play().catch(console.error);

        }

    });

});


/* =========================================
   12D. CREATE IMAGES AND VIDEOS
========================================== */

function createProjectItem(data, projectName) {

    const item = document.createElement("div");

    item.className = "project-item";


    /* AUTOMATIC PLACEMENT */

    if (data.belowImages) {

        item.classList.add("auto-below");

        item.dataset.project = projectName;

        item.dataset.gap = data.gap ?? 30;

    }


    /* POSITION AND SIZE */

    item.style.left = (data.x ?? 0) + "%";

    item.style.top = (data.y ?? 35) + "vh";

    item.style.width = (data.width ?? 100) + "%";

    item.style.zIndex = ++highestLayer;


    /* RESPONSIVE SIZE */

    if (data.maxWidth) {

        item.style.maxWidth = data.maxWidth + "px";

    }

    if (data.minWidth) {

        item.style.minWidth =
            `min(${data.minWidth}px, 100%)`;

    }


    /* AUTOMATIC STACKED LAYOUT */

    if (data.layout === "stack") {

        item.classList.add("stacked-item");

        item.dataset.layoutProject = projectName;

        item.dataset.gap = data.gap ?? 30;

    }


    /* HORIZONTAL ALIGNMENT */

    if (data.align === "center") {

        item.style.left = "50%";

        item.style.transform = "translateX(-50%)";

    }

    if (data.align === "left") {

        item.style.left = "0";

    }

    if (data.align === "right") {

        item.style.left = "auto";

        item.style.right = "0";

    }


    /* IMAGE */

    if (data.type === "image") {

        const image = document.createElement("img");

        image.src = data.src;

        image.alt = data.alt || "";

        image.draggable = false;

        item.appendChild(image);

        image.tabIndex = 0;

        image.addEventListener("click", () => {

            openImageViewer(projectName, data);

        });

        image.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openImageViewer(projectName, data);

            }

        });

    }


    /* VIDEO */

    if (data.type === "video") {

        const video = document.createElement("video");

        video.src = data.src;

        video.controls = data.controls ?? true;

        video.autoplay = data.autoplay ?? false;

        video.loop = data.loop ?? false;

        video.muted = data.muted ?? false;

        video.playsInline = true;

        video.preload = "metadata";

        item.appendChild(video);

    }


    /* TEXT */

    if (data.type === "text") {

        if (data.belowImages) {

            item.classList.add("auto-below");

            item.dataset.project = data.project;

            item.dataset.gap = data.gap ?? 30;

        }

        const text = document.createElement("div");

        text.textContent = data.text;

        text.style.fontFamily =
            data.fontFamily || "Times New Roman, serif";

        text.style.fontSize =
            data.fontSize || "20px";

        text.style.fontWeight =
            data.fontWeight || "400";

        text.style.textAlign =
            data.textAlign || "center";

        text.style.lineHeight = "1.2";

        text.style.letterSpacing = "0";

        text.style.fontVariationSettings = "inherit";

        text.style.color = data.color || "#000000";

        item.appendChild(text);

    }


    /* JUSTIFIED GRID */

    if (data.type === "filmstrip") {

        const strip = document.createElement("div");

        strip.className = "filmstrip";

        data.images.forEach(src => {

            const frame = document.createElement("div");

            frame.className = "filmstrip-frame";

            const image = document.createElement("img");

            image.src = src;

            image.draggable = false;

            image.tabIndex = 0;


            function updateRatio() {

                if (image.naturalHeight > 0) {

                    frame.style.flexGrow =
                        image.naturalWidth / image.naturalHeight;

                }

            }

            image.addEventListener("load", updateRatio);

            if (image.complete) {

                updateRatio();

            }


            function enlarge() {

                openImageViewer(projectName, src);

            }

            image.addEventListener("click", enlarge);

            image.addEventListener("keydown", event => {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    enlarge();

                }

            });

            frame.appendChild(image);

            strip.appendChild(frame);

        });

        item.appendChild(strip);

    }


    /* MAGAZINE VIEWER */

    if (data.type === "magazine") {

        item.appendChild(createMagazine(data));

    }


    /* CREDITS */

    if (data.credits) {

        const credits = document.createElement("div");

        credits.className = "project-credits";

        data.credits.forEach(text => {

            const line = document.createElement("div");

            line.textContent = text;

            credits.appendChild(line);

        });

        item.appendChild(credits);

    }


    /* BRING HOVERED IMAGE TO THE FRONT */

    if (data.type === "image") {

        const originalLayer = item.style.zIndex;

        item.addEventListener("pointerenter", () => {

            item.style.zIndex = ++highestLayer;

        });

        item.addEventListener("pointerleave", () => {

            item.style.zIndex = originalLayer;

        });

    }

    return item;

}


/* =========================================
   12E. DRAG AND DROP
========================================== */

function makeDraggable(item, handle) {

    let dragging = false;

    let startX;
    let startY;

    let originalX;
    let originalY;


    /* START DRAGGING */

    handle.addEventListener("pointerdown", event => {

        if (event.button !== 0) return;

        event.preventDefault();

        dragging = true;

        startX = event.clientX;

        startY = event.clientY;

        originalX = item.offsetLeft;

        originalY = item.offsetTop;

        item.classList.add("dragging");

        handle.setPointerCapture(event.pointerId);

    });


    /* MOVE OBJECT */

    handle.addEventListener("pointermove", event => {

        if (!dragging) return;

        const moveX = event.clientX - startX;

        const moveY = event.clientY - startY;

        item.style.left = originalX + moveX + "px";

        item.style.top = originalY + moveY + "px";

        updatePageHeight();

    });


    /* STOP DRAGGING */

    function stopDragging() {

        dragging = false;

        item.classList.remove("dragging");

    }

    handle.addEventListener("pointerup", stopDragging);

    handle.addEventListener("pointercancel", stopDragging);

    handle.addEventListener("lostpointercapture", stopDragging);

}


/* =========================================
   12F. LOADING SCREEN
========================================== */

const loadingScreen =
    document.getElementById("loading-screen");

const dots =
    document.getElementById("loading-dots");

let dotCount = 1;


/* ANIMATED LOADING DOTS */

const dotAnimation = setInterval(() => {

    dotCount = dotCount % 3 + 1;

    dots.textContent = ".".repeat(dotCount);

}, 450);


/* SHOW ONLY IF LOADING TAKES TIME */

const loadingDelay = setTimeout(() => {

    loadingScreen.classList.add("visible");

}, 500);


/* HIDE WHEN WEBSITE IS READY */

function finishLoading() {

    clearTimeout(loadingDelay);

    clearInterval(dotAnimation);

    loadingScreen.classList.remove("visible");

}


if (document.readyState === "complete") {

    finishLoading();

} else {

    window.addEventListener("load", finishLoading, {

        once: true

    });

}


/* =========================================
   12G. FULLSCREEN IMAGE VIEWER
========================================== */

const imageViewer =
    document.getElementById("image-viewer");

const viewerImage =
    document.getElementById("viewer-image");

const viewerClose =
    document.querySelector(".viewer-close");

const viewerPrev =
    document.querySelector(".viewer-prev");

const viewerNext =
    document.querySelector(".viewer-next");

let viewerImages = [];

let currentImageIndex = 0;

let previousFocus = null;


/* OPEN IMAGE VIEWER */

function openImageViewer(projectName, selectedImage) {

    viewerImages = projects[projectName].flatMap(data => {

        if (data.type === "image") {

            return [data];

        }

        if (data.type === "filmstrip") {

            return data.images.map(src => ({

                type: "image",
                src: src

            }));

        }

        return [];

    });

    currentImageIndex = viewerImages.findIndex(data =>

        data === selectedImage ||
        data.src === selectedImage

    );

    if (currentImageIndex === -1) return;

    previousFocus = document.activeElement;

    updateViewerImage();

    imageViewer.hidden = false;

    document.body.classList.add("viewer-open");

    viewerClose.focus();

}


/* UPDATE IMAGE */

function updateViewerImage() {

    const data = viewerImages[currentImageIndex];

    viewerImage.src = data.src;

    viewerImage.alt = data.alt || "";

    viewerPrev.hidden = viewerImages.length < 2;

    viewerNext.hidden = viewerImages.length < 2;

}


/* NEXT IMAGE */

function nextImage() {

    if (viewerImages.length < 2) return;

    currentImageIndex =
        (currentImageIndex + 1) % viewerImages.length;

    updateViewerImage();

}


/* PREVIOUS IMAGE */

function previousImage() {

    if (viewerImages.length < 2) return;

    currentImageIndex =
        (currentImageIndex - 1 + viewerImages.length)
        % viewerImages.length;

    updateViewerImage();

}


/* CLOSE IMAGE VIEWER */

function closeImageViewer() {

    imageViewer.hidden = true;

    viewerImage.removeAttribute("src");

    document.body.classList.remove("viewer-open");

    previousFocus?.focus();

}


/* MOUSE CONTROLS */

viewerNext.addEventListener("click", nextImage);

viewerPrev.addEventListener("click", previousImage);

viewerClose.addEventListener("click", closeImageViewer);


/* KEYBOARD CONTROLS */

document.addEventListener("keydown", event => {

    if (imageViewer.hidden) return;

    if (event.key === "ArrowRight") {

        event.preventDefault();

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        previousImage();

    }

    if (event.key === "Escape") {

        closeImageViewer();

    }

    if (event.key === "Tab") {

        const buttons = [
            viewerPrev,
            viewerNext,
            viewerClose
        ].filter(button => !button.hidden);

        const index =
            buttons.indexOf(document.activeElement);

        const nextIndex = event.shiftKey
            ? (index - 1 + buttons.length) % buttons.length
            : (index + 1) % buttons.length;

        event.preventDefault();

        buttons[nextIndex].focus();

    }

});


/* =========================================
   12H. ABOUT AND CONTACT PANELS
========================================== */

const infoToggles = document.querySelectorAll(".info-toggle");

infoToggles.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const container = link.closest(".info-container");
        const wasOpen = container.classList.contains("open");


        /* CLOSE ALL PANELS */

        infoToggles.forEach(otherLink => {

            otherLink.closest(".info-container")
                .classList.remove("open");

            otherLink.classList.remove("active");

            otherLink.setAttribute("aria-expanded", "false");

        });


        /* OPEN SELECTED PANEL */

        if (!wasOpen) {

            container.classList.add("open");

            link.classList.add("active");

            link.setAttribute("aria-expanded", "true");

        }

    });

});

/* =========================================
   12I. NAME — RESET WEBSITE
========================================== */

const nameTitle = document.querySelector(".name");

nameTitle.addEventListener("click", () => {

    /* CLOSE PROJECT */

    lockedProject = null;

    hideProject();

    projectLinks.forEach(link => {

        link.classList.remove("active");
        link.setAttribute("aria-expanded", "false");

    });


    /* CLOSE ABOUT AND CONTACT */

    infoToggles.forEach(link => {

        link.closest(".info-container")
            .classList.remove("open");

        link.classList.remove("active");
        link.setAttribute("aria-expanded", "false");

    });


    /* RESET NAME COLOR */

    nameTitle.style.color = "";


    /* RETURN TO TOP */

    window.scrollTo(0, 0);

});
/* =========================================
   12J. RANDOMIZE PROJECT
========================================== */

const randomizeButton =
    document.querySelector(".randomize-button");

randomizeButton.addEventListener("click", () => {

    const availableProjects =
        Array.from(projectLinks).filter(link => {

            const projectName = link.dataset.project;

            return (
                projectName !== lockedProject &&
                projects[projectName]?.length > 0
            );

        });

    if (availableProjects.length === 0) return;

    const randomIndex = Math.floor(
        Math.random() * availableProjects.length
    );

    availableProjects[randomIndex].click();

    window.scrollTo(0, 0);

});


/* =========================================
   MOBILE NOTICE
========================================== */

const mobileNotice = document.querySelector("#mobile-notice");

const mobileNoticeClose = document.querySelector(
    ".mobile-notice-close"
);

const isMobileDevice = window.matchMedia(
    "(max-width: 767px) and (pointer: coarse)"
).matches;

if (
    isMobileDevice &&
    !sessionStorage.getItem("mobileNoticeDismissed")
) {

    mobileNotice.hidden = false;

}

mobileNoticeClose.addEventListener("click", () => {

    mobileNotice.hidden = true;

    sessionStorage.setItem(
        "mobileNoticeDismissed",
        "true"
    );

});