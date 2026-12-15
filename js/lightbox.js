
/* CSS page */

document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(
        ".css-clickable-image"
    );

    if (images.length === 0) {
        return;
    }

    // Create lightbox
    const lightbox = document.createElement("div");
    lightbox.className = "css-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Enlarged image");
    lightbox.hidden = true;

    // Enlarged image
    const largeImage = document.createElement("img");
    largeImage.className = "css-lightbox-image";

    // Close button
    const closeButton = document.createElement("button");
    closeButton.className = "css-lightbox-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close image");
    closeButton.type = "button";

    lightbox.appendChild(largeImage);
    lightbox.appendChild(closeButton);
    document.body.appendChild(lightbox);

    let previousFocus = null;

    function openLightbox(image) {
        previousFocus = document.activeElement;

        largeImage.src = image.src;
        largeImage.alt = image.alt;

        lightbox.hidden = false;
        document.body.classList.add("css-lightbox-open");

        closeButton.focus();
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.classList.remove("css-lightbox-open");

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    images.forEach(function (image) {

        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute(
            "aria-label",
            "Enlarge image: " + image.alt
        );

        image.addEventListener("click", function () {
            openLightbox(image);
        });

        image.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(image);
            }
        });

    });

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (lightbox.hidden) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "Tab") {
            event.preventDefault();
            closeButton.focus();
        }
    });

});
