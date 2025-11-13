// Setup untuk tombol menu mobile
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const formMessage = document.getElementById("form-message");
const quoteForm = document.getElementById("quote-form");

// Daftar semua tombol CTA untuk scroll
const ctaButtons = [document.getElementById("cta-desktop"), document.getElementById("cta-mobile"), document.getElementById("cta-hero")];

function toggleMobileMenu() {
  // Menggunakan display: block/none untuk transisi sederhana
  if (mobileMenu.style.display === "block") {
    mobileMenu.style.display = "none";
  } else {
    mobileMenu.style.display = "block";
  }
}

function closeMobileMenu() {
  mobileMenu.style.display = "none";
}

mobileMenuButton.addEventListener("click", toggleMobileMenu);

// Scroll ke bagian kontak saat tombol CTA diklik
ctaButtons.forEach((button) => {
  if (button) {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      closeMobileMenu(); // Tutup menu mobile jika ada
    });
  }
});

// Simulasi submit form (tidak mengirim data ke server)
quoteForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitButton = quoteForm.querySelector(".submit-btn");

  // 1. Tampilkan pesan loading
  formMessage.style.display = "block";
  formMessage.classList.remove("text-green-success");
  formMessage.textContent = "Mengirim permintaan, mohon tunggu...";

  // 2. Nonaktifkan tombol
  submitButton.disabled = true;

  // 3. Simulasi jeda API (3 detik)
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const name = document.getElementById("name").value;

  // 4. Tampilkan pesan sukses
  formMessage.classList.add("text-green-success");
  formMessage.textContent = `Terima kasih, ${name}! Kami sudah menerima permintaan Anda dan akan segera menghubungi Anda melalui email.`;

  // 5. Reset form
  quoteForm.reset();

  // 6. Aktifkan kembali tombol
  submitButton.disabled = false;

  // 7. Sembunyikan pesan setelah 5 detik
  setTimeout(() => {
    formMessage.style.display = "none";
  }, 5000);
});
