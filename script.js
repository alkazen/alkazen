const eventForm = document.getElementById("eventForm");

eventForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const kode = document.getElementById("kode").value.trim();
  const jenisEvent = document.getElementById("jenisEvent").value;
  const pembayaran = document.querySelector('input[name="pembayaran"]:checked');

  document.querySelectorAll(".error").forEach((item) => {
    item.textContent = "";
  });

  if (nama === "") {
    document.getElementById("errNama").textContent = "Nama lengkap wajib diisi.";
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    document.getElementById("errEmail").textContent = "Email wajib diisi.";
    valid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById("errEmail").textContent = "Format email belum valid.";
    valid = false;
  }

  if (telepon === "") {
    document.getElementById("errTelepon").textContent = "Nomor telepon wajib diisi.";
    valid = false;
  } else if (Number(telepon) <= 0) {
    document.getElementById("errTelepon").textContent = "Nomor telepon harus bernilai positif.";
    valid = false;
  }

  if (kode === "") {
    document.getElementById("errKode").textContent = "Kode registrasi wajib diisi.";
    valid = false;
  } else if (kode.length < 6) {
    document.getElementById("errKode").textContent = "Kode registrasi minimal 6 karakter.";
    valid = false;
  }

  if (jenisEvent === "") {
    document.getElementById("errJenisEvent").textContent = "Silakan pilih jenis event.";
    valid = false;
  }

  if (!pembayaran) {
    document.getElementById("errPembayaran").textContent = "Pilih salah satu metode pembayaran.";
    valid = false;
  }

  if (valid) {
    alert("Pendaftaran berhasil dikirim.");
    eventForm.reset();
  }
});

let items = [{ name: "Meeting Vendor" }, { name: "Dekorasi Utama" }, { name: "Panggung dan Lighting" }, { name: "Dokumentasi Acara" }];

const itemList = document.getElementById("itemList");
const newItem = document.getElementById("newItem");
const addItemBtn = document.getElementById("addItemBtn");

function renderItems() {
  itemList.innerHTML = "";

  items.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "item";

    row.innerHTML = `
      <strong>${item.name}</strong>
      <button type="button" class="delete-btn" onclick="deleteItem(${index})">Hapus</button>
    `;

    itemList.appendChild(row);
  });
}

function addItem() {
  const value = newItem.value.trim();

  if (value === "") {
    alert("Nama item tidak boleh kosong.");
    return;
  }

  items.push({ name: value });
  newItem.value = "";
  renderItems();
}

function deleteItem(index) {
  items.splice(index, 1);
  renderItems();
}

addItemBtn.addEventListener("click", addItem);

newItem.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    addItem();
  }
});

document.querySelectorAll(".order-btn").forEach((button) => {
  button.addEventListener("click", function () {
    alert("Paket berhasil dipilih. Tim kami akan menghubungi Anda.");
  });
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("show");
  menuToggle.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", function () {
    navMenu.classList.remove("show");
    menuToggle.classList.remove("active");
  });
});

renderItems();
