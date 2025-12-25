import { useState } from "react";

export default function PublicLogin({ setAccess }) {
  const [password, setPassword] = useState("");

  const USER_PASS = import.meta.env.VITE_USER_PASSWORD;

  const login = () => {
    if (password === USER_PASS) {
      localStorage.setItem("userAuth", "granted");
      setAccess(true);
    } else {
      alert("❌ Wrong password");
    }
  };

  return (
    <div style={{
      textAlign: "center",
      marginTop: "120px",
      color: "white"
    }}>
      <h2>🔐 Enter Password to View Website</h2>
      <input
        type="password"
        placeholder="Enter Website Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: "10px", width: "220px" }}
      />
      <br /><br />
      <button onClick={login} style={{ padding: "8px 18px" }}>ENTER</button>
    </div>
  );
}
