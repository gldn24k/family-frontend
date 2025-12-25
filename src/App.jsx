import { useState } from "react";

// Components
import PublicLogin from "./components/PublicLogin";
import Navebar from "./components/Navebar";
import Home from "./components/Home";
import Beast from "./components/Beast";
import FamilyTree from "./components/FamilyTree";
import Skills from "./components/Skills";
import ModLogin from "./components/ModLogin";  // 🔐 NEW
import Mod from "./components/mod";            // 🛠 MOD PAGE
import ParticlesBackground from "./components/ParticlesBackground";

// CSS
import "./App.css";
import "./index.css";

function App() {
  const [page, setPage] = useState("home");
  const accessAllowed = localStorage.getItem("userAuth") === "granted";
  if (!accessAllowed) {
    return <PublicLogin setAccess={() => window.location.reload()} />;
  }

  const renderpage = () => {
  switch (page) {
    case "home":
      return <Home />;

    case "skills":
      return <Skills setPage={setPage} />;

    case "beast":
      return <Beast />;

    case "familytree":
      return <FamilyTree />;

    // 🔐 MOD PROTECTED PAGE
    case "mod":
      return localStorage.getItem("modAuth") === "allowed"
        ? <Mod />                     // 👈 use the correct imported component
        : <ModLogin setPage={setPage} />;

    // 🔐 MOD LOGIN PAGE
    case "modlogin":
      return <ModLogin setPage={setPage} />;

    default:
      return <Home />;
  }
};


  return (
    <>
      <ParticlesBackground />
      <Navebar setPage={setPage} />
      {renderpage()}
    </>
  );
}

export default App;
