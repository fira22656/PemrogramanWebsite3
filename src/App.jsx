import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [nama, setNama] = useState("");

  return (
    <div className="container">
      <h1>🚀 Project React Kelompok</h1>

      {/* Input Nama */}
      <input
        type="text"
        placeholder="Masukkan nama..."
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />

      <h2>Halo, {nama || "User"} 👋</h2>

      {/* Counter */}
      <div className="counter">
        <p>Counter: {count}</p>
        <button onClick={() => setCount(count + 1)}>Tambah</button>
        <button onClick={() => setCount(count - 1)}>Kurang</button>
      </div>
    </div>
  );
}

export default App;