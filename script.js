const WHATSAPP_NUMBER = "916283117815"; // Replace with WAO FITNESS's verified WhatsApp number.

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".wa-cta").forEach((cta) => {
  cta.addEventListener("click", (e) => {
    e.preventDefault();

    const message =
      "Hi WAO FITNESS! 👋\n\n" +
      "I'm interested in joining WAO FITNESS and would like more information about membership/training.";

    openWhatsApp(message);
  });
});

const menu = document.querySelector(".menu");
const nav = document.querySelector("#navLinks");

menu?.addEventListener("click", () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  nav.style.position = "absolute";
  nav.style.top = "78px";
  nav.style.left = "0";
  nav.style.right = "0";
  nav.style.padding = "25px";
  nav.style.background = "#0a0a0a";
  nav.style.flexDirection = "column";
  nav.style.gap = "20px";
});

document.querySelectorAll("#navLinks a").forEach((a) =>
  a.addEventListener("click", () => {
    if (innerWidth < 801) nav.style.display = "none";
  })
);

const trialForm = document.querySelector("#trialForm");

trialForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = trialForm.querySelector('input[type="text"]').value.trim();
  const phone = trialForm.querySelector('input[type="tel"]').value.trim();
  const goal = trialForm.querySelector("select").value;

  const message =
    "Hi WAO FITNESS! 👋\n\n" +
    "I'd like to request a callback.\n\n" +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Goal: ${goal}`;

  openWhatsApp(message);
});
