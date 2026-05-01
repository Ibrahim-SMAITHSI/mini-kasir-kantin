import { useState } from "react";
import MenuCard from "./MenuCard";

// 1. Data Statis Daftar Menu
const daftarMenu = [
  { id: 1, nama: "Nasi Goreng", harga: 15000, emoji: "🍛" },
  { id: 2, nama: "Mie Ayam", harga: 13000, emoji: "🍜" },
  { id: 3, nama: "Es Teh Manis", harga: 5000, emoji: "🍹" },
  { id: 4, nama: "Cilok Kuah", harga: 8000, emoji: "🍲" },
];

function App() {
  // 2. Menyiapkan State (Ingatan Komponen)
  const [pesanan, setPesanan] = useState([]);
  const [totalHarga, setTotalHarga] = useState(0);

  // 3. Fungsi Handler
  const handleTambahPesanan = (namaMenu, hargaMenu) => {
    // Menambah pesanan baru ke dalam array
    setPesanan([...pesanan, namaMenu]);
    // Menambah nominal ke total tagihan
    setTotalHarga(totalHarga + hargaMenu);
  };

  const resetPesanan = () => {
    setPesanan([]);
    setTotalHarga(0);
  };

  // 4. Tampilan Aplikasi
  return (
    <div style={{ display: "flex", padding: "20px", gap: "40px", fontFamily: "sans-serif" }}>
      
      {/* --- AREA KIRI: DAFTAR MENU --- */}
      <div style={{ flex: 1 }}>
        <h2 style={{ borderBottom: "2px solid #eee", paddingBottom: "10px" }}>
          Menu Kantin 🍽️
        </h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "1/1fr", gap: "10px", marginTop: "20px" }}>
          {daftarMenu.map((menu) => (
            <MenuCard
              key={menu.id}
              nama={menu.nama}
              harga={menu.harga}
              emoji={menu.emoji}
              onTambah={() => handleTambahPesanan(menu.nama, menu.harga)}
            />
          ))}
        </div>
      </div>

      {/* --- AREA KANAN: KERANJANG PESANAN --- */}
      <div style={{ width: "300px", background: "#f9f9f9", padding: "20px", borderRadius: "12px" }}>
        <h2 style={{ marginTop: 0 }}>Keranjang 🛒</h2>

        {/* Conditional Rendering */}
        {pesanan.length === 0 ? (
          <p style={{ color: "#888", fontStyle: "italic" }}>
            Keranjang masih kosong, ayo jajan!
          </p>
        ) : (
          <>
            <ul style={{ paddingLeft: "20px" }}>
              {pesanan.map((item, index) => (
                <li key={index} style={{ marginBottom: "5px" }}>{item}</li>
              ))}
            </ul>
            <hr />
            <h3 style={{ color: "#2c3e50" }}>
              Total Bayar: <br />
              <span style={{ color: "#27ae60" }}>Rp {totalHarga.toLocaleString()}</span>
            </h3>
            <button 
              onClick={resetPesanan}
              style={{ width: "100%", padding: "10px", cursor: "pointer", background: "#e74c3c", color: "white", border: "none", borderRadius: "5px" }}
            >
              Kosongkan Keranjang
            </button>
          </>
        )}
      </div>

    </div>
  );
}

export default App;