import { useState, useEffect } from "react";

export default function EditPerson({ personId }) {
  const [form, setForm] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/family/${personId}`)
      .then(res => res.json())
      .then(data => setForm(data));
  }, [personId]);

  const update = async () => {
    await fetch(`http://localhost:5000/api/family/update/${personId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    alert("✔️ Updated!");
  };

  if (!form) return <p style={{color:"white"}}>Loading...</p>;

  return (
    <div style={{color:"white", padding: "40px"}}>
      <h2>Edit {form.name}</h2>
      <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      <input value={form.father} onChange={e=>setForm({...form,father:e.target.value})}/>
      <input value={form.mother} onChange={e=>setForm({...form,mother:e.target.value})}/>
      <button onClick={update}>Save</button>
    </div>
  );
}
