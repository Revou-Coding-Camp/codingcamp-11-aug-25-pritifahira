const modal = document.getElementById('nameModal');
const saveBtn = document.getElementById('saveNameBtn');
const nameInput = document.getElementById('nameInput');
const displayName = document.getElementById('displayName');

function openModal() {
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden'); // disable scroll
    nameInput.focus();
}

function closeModal() {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden'); // enable scroll
}

// Saat klik save
saveBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name !== "") {
        localStorage.setItem('username', name);
        displayName.textContent = name;
        closeModal();
    } else {
        alert("Please enter your name!");
    }
});

// Saat load halaman
window.addEventListener('load', () => {
    const savedName = localStorage.getItem('username');
    if (savedName) {
        displayName.textContent = savedName;
    } else {
        openModal();
    }
});

// Saat klik displayName → untuk ubah nama
displayName.addEventListener('click', () => {
    nameInput.value = localStorage.getItem('username') || "";
    openModal();
});

document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("nama").value.trim();
  const birth = document.getElementById("birth_date").value;
  const gender = document.querySelector('input[name="gender"]:checked')?.value || "";
  const message = document.getElementById("message_text").value.trim();

  if (!name || !birth || !gender || !message) {
    alert("Please fill all fields!");
    return;
  }

  // Tanggal & waktu sekarang
  const now = new Date().toLocaleString();

  // Sembunyikan pesan "belum ada"
  document.getElementById("noMessage").classList.add("hidden");

  // Tampilkan hasil
  document.getElementById("yesMessage").classList.remove("hidden");
  document.getElementById("msgTime").textContent = `at: ${now}`;
  document.getElementById("msgName").textContent = `Name: ${name}`;
  document.getElementById("msgBirth").textContent = `Birth Date: ${birth}`;
  document.getElementById("msgGender").textContent = `Gender: ${gender}`;
  document.getElementById("msgContent").textContent = `Message: ${message}`;

  // Reset form
  this.reset();
});