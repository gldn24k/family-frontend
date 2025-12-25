import { useState } from "react";

export default function Mod() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [editing, setEditing] = useState(null);

  // 🔍 SEARCH MEMBER
  const searchPerson = async (nameToSearch = query) => {
  try {
    if (!nameToSearch.trim()) return alert("❌ Enter a name");

    const res = await fetch(`http://192.168.29.146:5000/api/family/search?name=${nameToSearch}`);
    const data = await res.json();

    if (!data || !data._id) {
      alert("❌ No person found");
      setResult(null);
      return;
    }

    setResult(data);
  } catch (err) {
    alert("Server error ❌");
  }
};



  // ✔ APPROVE
  const approvePerson = async (id) => {
    await fetch(`http://192.168.29.146:5000/api/family/approve/${id}`, {
      method: "PUT",
    });
    alert("✔ Approved Successfully");
    setResult({ ...result, status: "approved" });
  };

  // 💾 SAVE UPDATE
  const saveUpdate = async () => {
    await fetch(`http://192.168.29.146:5000/api/family/update/${editing._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    alert("✔ Updated Successfully");
    setResult(editing);
    setEditing(null);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px", color: "white" }}>

      <h2>🔐 MOD PANEL</h2>

      {/* 🔍 SEARCH BOX */}
      <input
        type="text"
        placeholder="Search by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "260px" }}
      />
      <button
        onClick={searchPerson}
        style={{ marginLeft: "10px", padding: "8px 14px" }}
      >
        🔍 Search
      </button>

      {/* 📌 SHOW FILLED DETAILS */}
      {result && !editing && (
        <div style={{
          marginTop: "30px",
          background: "rgba(255,255,255,0.08)",
          padding: "20px",
          width: "350px",
          marginLeft: "auto",
          marginRight: "auto",
          borderRadius: "10px"
        }}>
          <img
            src={result.imageUrl || (result.gender === "female"
              ? "/assets/woman.png"
              : "/assets/man.png")}
            width="90"
            style={{ borderRadius: "50%" }}
          />
          <h3>{result.name || "Unknown"}</h3>
<p>
  👨 Father: {result.father && result.father !== "N.A" ? (
    <span
      style={{ color: "#4da6ff", cursor: "pointer", textDecoration: "underline" }}
      onClick={() => {
        setQuery(result.father);
        searchPerson(result.father);
      }}
    >
      {result.father}
    </span>
  ) : "N.A"}
</p>

<p>
  👩 Mother: {result.mother && result.mother !== "N.A" ? (
    <span
      style={{ color: "#ff8ced", cursor: "pointer", textDecoration: "underline" }}
      onClick={() => {
        setQuery(result.mother);
        searchPerson(result.mother);
      }}
    >
      {result.mother}
    </span>
  ) : "N.A"}
</p>

<p>🎂 DOB: {result.dob && result.dob !== "N.A" ? result.dob : "N.A"}</p>
<p>⚧ Gender: {result.gender && result.gender !== "unknown" ? result.gender : "N.A"}</p>
<p>📍 Status: {result.status || "N.A"}</p>


          {result.status === "pending" && (
            <button
              onClick={() => approvePerson(result._id)}
              style={{ padding: "6px 12px", marginTop: "10px", background: "green" }}
            >
              ✔ Approve
            </button>
          )}

          <button
            onClick={() => setEditing(result)}
            style={{ padding: "6px 12px", marginTop: "10px", background: "orange" }}
          >
            ✏ Edit
          </button>
        </div>
      )}

      {/* ✏ EDIT FORM */}
      {editing && (
        <div style={{
          marginTop: "30px",
          background: "rgba(255,255,255,0.1)",
          padding: "20px",
          width: "350px",
          margin: "auto",
          borderRadius: "10px"
        }}>

          <h3>✏ Editing: {editing.name}</h3>

          {["name", "father", "mother", "dob", "imageUrl"].map((field) => (
            <input
              key={field}
              type={field === "dob" ? "date" : "text"}
              placeholder={field}
              value={editing[field] || ""}
              onChange={(e) => setEditing({ ...editing, [field]: e.target.value })}
              style={{ width: "100%", padding: "8px", margin: "6px 0" }}
            />
          ))}

          <select
            value={editing.gender}
            onChange={(e) => setEditing({ ...editing, gender: e.target.value })}
            style={{ width: "100%", padding: "8px", margin: "6px 0" }}
          >
            <option value="male">♂ Male</option>
            <option value="female">♀ Female</option>
            <option value="unknown">Unknown</option>
          </select>

          <button onClick={saveUpdate}
            style={{ background: "green", padding: "8px 14px", marginTop: "10px" }}>
            💾 Save
          </button>

          <button
            onClick={() => setEditing(null)}
            style={{ background: "gray", padding: "8px 14px", marginTop: "10px", marginLeft: "10px" }}
          >
            ❌ Cancel
          </button>
        </div>
      )}
    </div>
  );
}
