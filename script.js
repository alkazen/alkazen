// ================= VALIDASI FORM =================
document.getElementById("eventForm").addEventListener("submit", function(e){
    e.preventDefault();

    let valid = true;

    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let hp = document.getElementById("hp").value;
    let event = document.getElementById("event").value;
    let bayar = document.querySelector('input[name="bayar"]:checked');

    // reset error
    document.querySelectorAll(".error").forEach(e => e.innerText="");

    if(nama === ""){
        document.getElementById("errNama").innerText="Nama wajib diisi";
        valid = false;
    }

    if(!email.includes("@")){
        document.getElementById("errEmail").innerText="Email tidak valid";
        valid = false;
    }

    if(hp <= 0){
        document.getElementById("errHp").innerText="Nomor harus positif";
        valid = false;
    }

    if(event === ""){
        document.getElementById("errEvent").innerText="Pilih event";
        valid = false;
    }

    if(!bayar){
        document.getElementById("errBayar").innerText="Pilih metode pembayaran";
        valid = false;
    }

    if(valid){
        alert("Pendaftaran berhasil!");
    }
});


// ================= DATA DINAMIS =================
let items = [
    {name:"Seminar"},
    {name:"Workshop"},
    {name:"Concert"},
    {name:"Festival"}
];

function renderItems(){
    let list = document.getElementById("itemList");
    list.innerHTML = "";

    items.forEach((item, index)=>{
        let div = document.createElement("div");
        div.className = "item";
        div.innerHTML = `
            ${item.name}
            <button onclick="deleteItem(${index})">Hapus</button>
        `;
        list.appendChild(div);
    });
}

function addItem(){
    let input = document.getElementById("newItem");
    if(input.value !== ""){
        items.push({name:input.value});
        input.value="";
        renderItems();
    }
}

function deleteItem(index){
    items.splice(index,1);
    renderItems();
}

// render awal
renderItems();document.querySelectorAll(".order-btn").forEach(btn => {
    btn.addEventListener("click", function(){
        alert("Pesanan berhasil! Tim kami akan menghubungi Anda.");
    });
});