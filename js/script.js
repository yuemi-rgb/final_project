
document.addEventListener("DOMContentLoaded", function () {

    // 1. Preview information
const previewData = {
    starto: {
        title: "STARTO",
        description: "A productivity app designed to help students overcome task avoidance.",
        image: "image/starto_display.png",
        theme: "purple"
    },

    about: {
        title: "ABOUT ME",
        description: "Learn about my background in psychology, cognitive science, and UX design.",
        image: "",
        theme: "white"
    },

    blackboard: {
        title: "BLACKBOARD",
        description: "A UX redesign focused on improving navigation and usability.",
        image: "image/bb_display.png",
        theme: "purple"
    }
};


    // 2. Select elements
    const cards = document.querySelectorAll(".navigation-card");
    const preview = document.getElementById("floating-preview");
    const previewTitle = document.getElementById("preview-title");
    const previewDescription = document.getElementById("preview-description");
    const previewImage = document.getElementById("preview-image");
    const closeButton = document.getElementById("preview-close");
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    if (!preview || !previewTitle || !previewDescription ||
        !previewImage || !closeButton) {
        return;
    }

    const hoverDevice = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    let activeCard = null;

    // 3. Close preview
    function hidePreview() {
        preview.hidden = true;
        activeCard = null;

        cards.forEach(function (card) {
            const button = card.querySelector(".preview-trigger");

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }
        });
    }

    // 4. Show preview
    function showPreview(card) {
        const key = card.dataset.preview;
        const data = previewData[key];

        if (!data) {
            return;
        }

        activeCard = card;

        // Update text
        previewTitle.textContent = data.title;
        previewDescription.textContent = data.description;

        // Update preview image
        if (data.image) {
            previewImage.src = data.image;
            previewImage.alt = data.title + " preview";
            previewImage.hidden = false;
        } else {
            previewImage.hidden = true;
            previewImage.removeAttribute("src");
        }

        // Switch preview colors
        preview.classList.remove(
            "preview-purple",
            "preview-white"
        );

        preview.classList.add("preview-" + data.theme);

        // Update button states
        cards.forEach(function (item) {
            const button = item.querySelector(".preview-trigger");

            if (button) {
                button.setAttribute(
                    "aria-expanded",
                    String(item === card)
                );
            }
        });

        preview.hidden = false;

        // Reset previous position
        preview.style.left = "";
        preview.style.top = "";

        // Position on devices that support hover
        if (hoverDevice.matches || window.innerWidth >= 768) {
            const rect = card.getBoundingClientRect();

            const width = preview.offsetWidth;
            const height = preview.offsetHeight;

            let left = rect.left +
                rect.width / 2 - width / 2;

            let top = rect.top +
                rect.height / 2 - height / 2;

            // Keep preview within viewport
            left = Math.max(
                12,
                Math.min(left, window.innerWidth - width - 12)
            );

            top = Math.max(
                12,
                Math.min(top, window.innerHeight - height - 12)
            );

            preview.style.left = left + "px";
            preview.style.top = top + "px";
        }
    }

    // 5. Card interactions
    cards.forEach(function (card) {

        const link = card.querySelector(
            ".navigation-card-link"
        );

        const previewButton = card.querySelector(
            ".preview-trigger"
        );

        // Mouse hover
        card.addEventListener("mouseenter", function () {
            if (hoverDevice.matches) {
                showPreview(card);
            }
        });

        card.addEventListener("mouseleave", function () {
            if (hoverDevice.matches) {
                hidePreview();
            }
        });

        // Keyboard focus on card link
        if (link) {
            link.addEventListener("focus", function () {
                if (hoverDevice.matches) {
                    showPreview(card);
                }
            });

            link.addEventListener("blur", function () {
                if (hoverDevice.matches) {
                    hidePreview();
                }
            });
        }

        // Touchscreen preview button
        if (previewButton) {
            previewButton.addEventListener("click", function () {
                if (activeCard === card && !preview.hidden) {
                    hidePreview();
                } else {
                    showPreview(card);
                }
            });
        }
    });

    // 6. Close button
    closeButton.addEventListener("click", function () {
        const previousCard = activeCard;

        hidePreview();

        if (previousCard) {
            const button = previousCard.querySelector(
                ".preview-trigger"
            );

            if (button && !hoverDevice.matches) {
                button.focus();
            }
        }
    });

    // 7. Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            hidePreview();
        }
    });

    // 8. Click outside to close
    document.addEventListener("pointerdown", function (event) {
        if (
            !preview.hidden &&
            !preview.contains(event.target) &&
            !event.target.closest(".navigation-card")
        ) {
            hidePreview();
        }
    });

    // 9. Close on resize or scroll
    window.addEventListener("resize", hidePreview);
    window.addEventListener("scroll", hidePreview);

});

