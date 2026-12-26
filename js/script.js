document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const alertBox = document.getElementById("alertBox");

  if (!form || !alertBox) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    alertBox.style.display = "none";
    alertBox.className = "alert-message";

    if (!name || !email || !message) {
      alertBox.textContent = "Lütfen tüm alanları doldur.";
      alertBox.classList.add("alert-error");
      alertBox.style.display = "block";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alertBox.textContent = "Geçerli bir e-posta adresi gir.";
      alertBox.classList.add("alert-error");
      alertBox.style.display = "block";
      return;
    }

    alertBox.textContent = "Mesajın kaydedildi (demo gönderim).";
    alertBox.classList.add("alert-success");
    alertBox.style.display = "block";
    form.reset();
  });
});