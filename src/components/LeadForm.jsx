import { useState } from "react";
import axios from "axios";

function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const submitLead = async () => {
    await axios.post("http://localhost:5000/api/leads", form);
    alert("Lead submitted!");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div>
      <h2>Contact Form</h2>

      <input placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input placeholder="Phone"
        value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })} />

      <textarea placeholder="Message"
        value={form.message}
        onChange={e => setForm({ ...form, message: e.target.value })} />

      <button onClick={submitLead}>Submit</button>
    </div>
  );
}

export default LeadForm;
