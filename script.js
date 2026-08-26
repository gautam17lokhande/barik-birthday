const upload = document.getElementById("photoUpload");
const uploadedGallery = document.getElementById("uploadedGallery");
const modal = document.getElementById("modal");
const heartBtn = document.getElementById("heartBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const closeModal = document.getElementById("closeModal");
const closeModal2 = document.getElementById("closeModal2");
const hearts = document.querySelector(".hearts");

function makeHearts(count = 22) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("span");
    h.className = "heart-particle";
    h.textContent = ["❤️","💕","💗","💖","💘"][Math.floor(Math.random()*5)];
    h.style.left = Math.random()*100 + "%";
    h.style.bottom = "-30px";
    h.style.setProperty("--x", (Math.random()*240-120) + "px");
    h.style.animationDelay = (Math.random()*.9) + "s";
    hearts.appendChild(h);
    setTimeout(() => h.remove(), 4200);
  }
}

heartBtn.addEventListener("click", () => {
  makeHearts(35);
  heartBtn.textContent = "Love Sent! ❤️";
  setTimeout(() => heartBtn.textContent = "Send Love 💌", 1800);
});

function openModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  makeHearts(45);
}
function hideModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
surpriseBtn.addEventListener("click", openModal);
closeModal.addEventListener("click", hideModal);
closeModal2.addEventListener("click", hideModal);
modal.addEventListener("click", e => { if (e.target === modal) hideModal(); });

upload.addEventListener("change", e => {
  [...e.target.files].forEach(file => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = event => {
      const img = document.createElement("img");
      img.src = event.target.result;
      img.alt = "Uploaded memory";
      uploadedGallery.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
});

// Gentle floating hearts in the background
setInterval(() => {
  if (document.visibilityState === "visible") {
    const h = document.createElement("span");
    h.className = "heart-particle";
    h.textContent = "♥";
    h.style.left = Math.random()*100 + "%";
    h.style.bottom = "-30px";
    h.style.opacity = ".35";
    h.style.setProperty("--x", (Math.random()*120-60) + "px");
    h.style.animationDuration = "6s";
    hearts.appendChild(h);
    setTimeout(() => h.remove(), 6200);
  }
}, 1300);
