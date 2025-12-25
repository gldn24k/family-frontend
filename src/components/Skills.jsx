import { useState } from "react";

function Skills({ setPage }) {
  
  const [person, setPerson] = useState({
    name: "",
    mother: "",
    father: "",
    profession: "",
    dob: "",
    about: "",
  });
  

  // 🔹 Restricted input handler (name, mother, father)
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Only alphabets and spaces
    const alphabetRegex = /^[A-Za-z\s]*$/;
    if (!alphabetRegex.test(value)) {
      alert("Only alphabetic characters are allowed");
      return;
    }

    // No consecutive spaces
    if (value.includes("  ")) {
      alert("Consecutive spaces are not allowed");
      return;
    }

    // Max 30 characters
    if (value.length > 30) {
      alert("Maximum 30 characters allowed");
      return;
    }

    setPerson({
      ...person,
      [name]: value,
    });
  };

  // 🔹 About handler (NO restrictions)
  const handleAboutChange = (e) => {
    setPerson({
      ...person,
      about: e.target.value,
    });
  };

  // 🔹 Submit handler
 const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !person.name.trim() ||
    !person.mother.trim() ||
    !person.father.trim() ||
    !person.dob
  ) {
    alert("Please fill all required fields");
    return;
  }

  try {
    const response = await fetch("http://192.168.29.146:5000/api/family", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(person),
    });

    // 🔑 THIS CHECK WAS MISSING BEFORE
    if (!response.ok) {
      throw new Error("Backend error");
    }

    alert("Data submitted successfully!");
    setPage("home");
  } catch (error) {
    console.error("Submit error:", error);
    alert("Submission failed");
  }
};
  

  return (
    <form className="addContainer" onSubmit={handleSubmit}>

      {/* FULL NAME */}
      <div className="inputGroup">
        <label className="lab">FULL NAME *</label>
        <input
          className="lab1"
          type="text"
          name="name"
          value={person.name}
          onChange={handleChange}
        />
        <p className="lab">{person.name.length} / 30 characters</p>
      </div>

      {/* MOTHER NAME */}
      <div className="inputGroup">
        <label className="lab">MOTHER'S NAME *</label>
        <input
          className="lab1"
          type="text"
          name="mother"
          value={person.mother}
          onChange={handleChange}
        />
        <p className="lab">{person.mother.length} / 30 characters</p>
      </div>

      {/* FATHER NAME */}
      <div className="inputGroup">
        <label className="lab">FATHER'S NAME *</label>
        <input
          className="lab1"
          type="text"
          name="father"
          value={person.father}
          onChange={handleChange}
        />
        <p className="lab">{person.father.length} / 30 characters</p>
      </div>

      {/* DATE OF BIRTH */}
      <div className="inputGroup">
        <label className="lab">DATE OF BIRTH *</label>
        <input
          className="lab1"
          type="date"
          name="dob"
          max={new Date().toISOString().split("T")[0]}
          value={person.dob}
          onChange={(e) =>
            setPerson({ ...person, dob: e.target.value })
          }
        />
      </div>

      {/* ABOUT (OPTIONAL) */}
      <div className="inputGroup">
        <label className="lab">ABOUT (optional)</label>
        <textarea
          className="about-box"
          value={person.about}
          onChange={handleAboutChange}
          placeholder="Write about the person..."
        />
      </div>
      <select
  value={person.gender}
  onChange={(e) => setPerson({ ...person, gender: e.target.value })}
  className="input"
>
  <option value="">Select Gender</option>
  <option value="male">Male</option>
  <option value="female">Female</option>
</select>

      {/* SUBMIT BUTTON */}
      <button type="submit" className="submit-btn">
        Submit
      </button>

    </form>
  );
}

export default Skills;
