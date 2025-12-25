import { useState } from "react";

export default function Login({ setAccess }) {
  const [input, setInput] = useState("");

  const correct = import.meta.env.VITE_USER_PASSWORD;

  const login = () => {
    if (input === correct) {
      localStorage.setItem("userAuth", "granted");
      setAccess(true);
    } else {
      alert("❌ Incorrect Password");
    }
  };

  return (
    <div style={styles.page}>
      <h2>🔒 Family Tree Access</h2>
      <input
        type="password"
        placeholder="Enter site password"
        onChange={(e) => setInput(e.target.value)}
        style={styles.input}
      />
      <button onClick={login} style={styles.btn}>Enter</button>
    </div>
  );
}

const styles = {
  page: { display: "flex", flexDirection: "column", alignItems: "center", marginTop: "150px", color: "white" },
  input: { padding: "8px", marginTop: "10px" },
  btn: { marginTop: "10px", padding: "8px 16px" }
};
