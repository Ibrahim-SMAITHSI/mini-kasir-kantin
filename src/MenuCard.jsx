const MenuCard = ({ menu, onTambah }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "10px",
        width: "180px", // Sedikit diperlebar agar teks tidak sesak
        textAlign: "center",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)", // Tambahan agar lebih estetik
        display: "inline-block",
        verticalAlign: "top"
      }}
    >
      <h1 style={{ margin: "0", fontSize: "40px" }}>
        {menu.emoji}
      </h1>
      
      <h3 style={{ marginBottom: "5px", fontSize: "1.1rem" }}>
        {menu.nama}
      </h3>
      
      <p style={{ margin: "0 0 15px 0", color: "#27ae60", fontWeight: "bold" }}>
        Rp {menu.harga.toLocaleString()}
      </p>

      {/* Button melapor ke App.js menggunakan fungsi onTambah */}
      <button
        style={{
          padding: "8px 15px",
          background: "#3498db",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "600"
        }}
        onClick={() => onTambah(menu.nama, menu.harga)}
      >
        + Tambah
      </button>
    </div>
  );
};

export default MenuCard;