import { useState } from "react";

export default function ModLogin({ setPage }) {
  const [password, setPassword] = useState("");

  // 🔐 GET PASSWORD FROM .env (frontend)
  const MOD_PASS = import.meta.env.VITE_MOD_PASSWORD;

  const handleLogin = () => {
    if (password === MOD_PASS) {
      localStorage.setItem("modAuth", "allowed");
      setPage("mod"); // redirect to mod panel
    } else {
      alert("❌ Incorrect password");
    }
  };

  return (
    <div style={{
      textAlign:"center",
      marginTop:"120px",
      color:"white",
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      gap:"12px"
    }}>
      <h2>🔐 MOD LOGIN</h2>

      <input
        type="password"
        placeholder="Enter MOD password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding:"10px",
          width:"230px",
          borderRadius:"6px",
          textAlign:"center"
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          padding:"10px 20px",
          background:"#5cb3ff",
          border:"none",
          borderRadius:"6px",
          cursor:"pointer",
          fontWeight:"600"
        }}>
        LOGIN
      </button>
    </div>
  );
}
