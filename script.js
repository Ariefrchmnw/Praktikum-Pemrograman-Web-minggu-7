const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Harap isi semua kolom sebelum mengirim pesan.");
    return;
  }

  alert(`Terima kasih, ${name}! Pesan Anda telah berhasil dikirim.`);
  contactForm.reset();
});


