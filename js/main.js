
/* 
   01 - IMAGE LIGHTBOX
 */

// Select all images on the HTML lesson page
const lessonImages = document.querySelectorAll(".html-lesson img");

// Create the lightbox overlay
const lightbox = document.createElement("div");
lightbox.classList.add("image-lightbox");

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close image viewer">
        &times;
    </button>
    <img src="" alt="">
`;

document.body.appendChild(lightbox);

// Get lightbox elements
const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

// Open lightbox when an image is clicked
lessonImages.forEach((image) => {
    image.style.cursor = "zoom-in";

    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";

        closeButton.focus();
    });
});

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";

    lightboxImage.src = "";
}

// Close using the X button
closeButton.addEventListener("click", closeLightbox);

// Close when clicking outside the image
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Close using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("active")) {
        closeLightbox();
    }
});


/* 
   02 - BACK TO TOP BUTTON
 */

// Create back-to-top button
const backToTop = document.createElement("button");

backToTop.classList.add("back-to-top");
backToTop.innerHTML = "&uarr;";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

// Show button when user scrolls down
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

// Scroll smoothly to the top
backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/*
   03 - COPY CODE BUTTON
 */

// Select all code examples
const codeBlocks = document.querySelectorAll(".html-lesson pre");

codeBlocks.forEach((block) => {

    // Create copy button
    const copyButton = document.createElement("button");

    copyButton.classList.add("copy-code");
    copyButton.textContent = "Copy";

    // Add button to code block
    block.appendChild(copyButton);

    // Copy code when clicked
    copyButton.addEventListener("click", async () => {

        const code = block.querySelector("code");

        if (!code) return;

        try {
            await navigator.clipboard.writeText(code.innerText);

            copyButton.textContent = "Copied!";

            setTimeout(() => {
                copyButton.textContent = "Copy";
            }, 2000);

        } catch (error) {
            copyButton.textContent = "Failed";
            console.error("Unable to copy code:", error);
        }
    });
});
