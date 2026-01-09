const items = document.querySelectorAll(".item");
const images = document.querySelectorAll(".image");
const previewBox = document.querySelector(".preview-box");
const previewImg = document.querySelector(".preview-img");
const categoryText = document.querySelector(".category");
const shadow = document.querySelector(".shadow");
const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let visibleImages = [];
let currentIndex = 0;

/* FILTER */
items.forEach(item => {
    item.addEventListener("click", () => {
        document.querySelector(".item.active").classList.remove("active");
        item.classList.add("active");

        const name = item.dataset.name;
        visibleImages = [];

        images.forEach(img => {
            if (name === "all" || img.dataset.name === name) {
                img.classList.remove("hide");
                visibleImages.push(img);
            } else {
                img.classList.add("hide");
            }
        });
    });
});

/* IMAGE CLICK */
images.forEach(img => {
    img.addEventListener("click", () => openPreview(img));
});

function openPreview(img) {
    visibleImages = visibleImages.length ? visibleImages : [...images];
    currentIndex = visibleImages.indexOf(img);

    previewImg.src = img.querySelector("img").src;
    categoryText.textContent = img.dataset.name;

    previewBox.classList.add("show");
    shadow.classList.add("show");
}

/* NAVIGATION */
prevBtn.onclick = () => {
    if (currentIndex > 0) {
        currentIndex--;
        updatePreview();
    }
};

nextBtn.onclick = () => {
    if (currentIndex < visibleImages.length - 1) {
        currentIndex++;
        updatePreview();
    }
};

function updatePreview() {
    previewImg.src =
        visibleImages[currentIndex].querySelector("img").src;
    categoryText.textContent =
        visibleImages[currentIndex].dataset.name;
}

/* CLOSE */
closeBtn.onclick = () => {
    previewBox.classList.remove("show");
    shadow.classList.remove("show");
};
