import { useEffect, useState } from "react";
import axios from "axios";

function LeadList() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leads")
      .then(res => setLeads(res.data));
  }, []);

  return (
    <div>
      <h2>CRM Dashboard</h2>

      {leads.map(lead => (
        <div key={lead._id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <h4>{lead.name}</h4>
          <p>Email: {lead.email}</p>
          <p>Phone: {lead.phone}</p>
          <p>Status: {lead.status}</p>
        </div>
      ))}
    </div>
  );
}

export default LeadList;
