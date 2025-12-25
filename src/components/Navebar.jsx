export default function Navebar ({ setPage }) {
  return (
    <nav>
      <div className="HELLO">

        <h1 onClick={() => setPage("home")}>HOME</h1>
        <h1 onClick={() => setPage("skills")}>ADD</h1>
        <h1 onClick={() => setPage("familytree")}>FAMILY-TREE</h1>

        {/* 🔧 Rename MODIFY → MODIFY PAGE if needed */}
        <h1 onClick={() => setPage("source")}>MODIFY</h1>

        {/* 🔐 Only MOD login (correct one) */}
        <h1 onClick={() => setPage("modlogin")}>MOD</h1>

        <img
          className="namb"
          
          alt="profile"
          style={{ width: "40px", cursor: "pointer" }}
        />

      </div>
    </nav>
  );
}
