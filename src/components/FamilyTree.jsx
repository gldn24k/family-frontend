import { useEffect, useState } from "react";
import defaultMale from "../images/man.png";
import defaultFemale from "../images/woman.png";


// 📌 Age calculation helper
function getAge(dob) {
  if (!dob) return "N/A";
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();

  const md = today.getMonth() - birth.getMonth();
  const dd = today.getDate() - birth.getDate();
  if (md < 0 || (md === 0 && dd < 0)) age--;

  return age;
}

function FamilyTree() {
  const [families, setFamilies] = useState([]);
  const [loading, setLoading] = useState(true);

  // STEP 1: BUILD FAMILY GROUPS
  const buildFamilyTree = (members) => {
    const map = {};
  
    members.forEach((child) => {
      if (!child.father || !child.mother) return;
  
      const key = `${child.father}__${child.mother}`;
  
      if (!map[key]) {
        const fatherData = members.find(m => m.name === child.father);
        const motherData = members.find(m => m.name === child.mother);
  
        map[key] = {
          father: child.father,
          fatherData: fatherData || null,
          mother: child.mother,
          motherData: motherData || null,
          children: [],
        };
      }
  
      map[key].children.push(child);
    });
  
    return Object.values(map);
  };

  // STEP 2: FETCH APPROVED ONLY
  useEffect(() => {
    fetch("http://192.168.29.146:5000/api/family/approved")
      .then((res) => res.json())
      .then((data) => {
        const tree = buildFamilyTree(data);
        setFamilies(tree);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ color: "white" }}>Loading Family Tree...</p>;

  return (
    <div className="tree-container" style={{ maxWidth: "1200px", margin: "auto" }}>
      <h2 className="tree-title">Family Tree</h2>

      {families.map((family, index) => (
        <FamilyNode key={index} family={family} />
      ))}
    </div>
  );
}

export default FamilyTree;


// ================= COMPONENTS =================

const FamilyNode = ({ family }) => {
  return (
    <div className="family-node">
      <div className="parents">
        <PersonCard person={family.fatherData} name={family.father} assumed="male" />
        <div className="joint-line"></div>
        <PersonCard person={family.motherData} name={family.mother} assumed="female" />
      </div>

      <div className="vertical-line"></div>

      <div className="children">
        {family.children.map((child) => (
          <PersonCard key={child._id} person={child} />
        ))}
      </div>
    </div>
  );
};


// ================= PERSON CARD =================

const PersonCard = ({ person, name, assumed }) => {
  const defaultNeutral = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

  const gender = person?.gender || assumed || "unknown";

  const profileImage =
    person?.imageUrl && person.imageUrl.trim() !== ""
      ? person.imageUrl
      : gender === "female"
      ? defaultFemale
      : gender === "male"
      ? defaultMale
      : defaultNeutral;

  return (
    <div className="person-card">
      <img
        src={profileImage}
        alt={name}
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          border: "2px solid white",
          objectFit: "cover",
        }}
      />

      <p style={{ marginTop: "10px", fontWeight: "bold" }}>
        {person ? person.name : name}
      </p>

      {person && (
        <div className="tooltip">
          <p><b>Name:</b> {person.name}</p>
          <p><b>Father:</b> {person.father || "N.A"}</p>
          <p><b>Mother:</b> {person.mother || "N.A"}</p>
          <p><b>DOB:</b> {person.dob || "N.A"}</p>
          <p><b>Age:</b> {getAge(person.dob)}</p>
        </div>
      )}
    </div>
  );
};
