const copyButtons = document.querySelectorAll(".prompt button");

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const prompt = button.closest(".prompt");
    const text = prompt.querySelector("p").innerText.trim();
    const original = button.innerText;

    try {
      await navigator.clipboard.writeText(text);
      button.innerText = "已复制";
      button.classList.add("done");
      window.setTimeout(() => {
        button.innerText = original;
        button.classList.remove("done");
      }, 1200);
    } catch {
      button.innerText = "复制失败";
      window.setTimeout(() => {
        button.innerText = original;
      }, 1200);
    }
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");
const lightboxClose = lightbox.querySelector(".lightbox-close");

document.querySelectorAll(".gallery figure").forEach((figure) => {
  figure.addEventListener("click", () => {
    const image = figure.querySelector("img");
    const caption = figure.querySelector("figcaption");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.innerText = caption ? caption.innerText : image.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

lightboxClose.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});
