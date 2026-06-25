const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

/* Open Lightbox */
galleryImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    showImage();
    lightbox.classList.add("active");
  });
});

/* Show Image */
function showImage() {
  lightboxImg.src = galleryImages[currentIndex].src;
}

/* Next */
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  showImage();
});

/* Previous */
prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + galleryImages.length) %
    galleryImages.length;
  showImage();
});

/* Close */
closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

/* Close when clicking outside image */
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

/* Keyboard Navigation */
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;

  if (e.key === "ArrowRight") {
    nextBtn.click();
  }

  if (e.key === "ArrowLeft") {
    prevBtn.click();
  }

  if (e.key === "Escape") {
    lightbox.classList.remove("active");
  }
});

/* Category Filter */
const filterButtons = document.querySelectorAll(".filters button");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const filter = button.dataset.filter;

    galleryItems.forEach(item => {

      if (
        filter === "all" ||
        item.classList.contains(filter)
      ) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});