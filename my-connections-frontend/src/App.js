import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editNumber, setEditNumber] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const res = await api.get("/contacts");
    setContacts(res.data);
  };

  const addContact = async () => {
    if (!name || !number) return;

    await api.post("/contacts/add", { name, number });
    setName("");
    setNumber("");
    fetchContacts();
  };

  const updateContact = async () => {
    await api.put(`/contacts/${editingId}`, {
      name: editName,
      number: editNumber,
      email: editEmail
    });
    setEditingId(null);
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await api.delete(`/contacts/${id}`);
    fetchContacts();
  };

  return (
    <div className="app-container">
      <h2>My Connections</h2>

      {/* ADD FORM */}
      <div className="add-form glass">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <button onClick={addContact}>Add</button>
      </div>

      {/* EDIT FORM */}
      {editingId && (
        <div className="edit-card glass">
          <h3>Edit Contact</h3>

          <input
            placeholder="Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />

          <input
            placeholder="Number"
            value={editNumber}
            onChange={(e) => setEditNumber(e.target.value)}
          />

          <input
            placeholder="Email"
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
          />

          <div className="edit-actions">
            <button className="update-btn" onClick={updateContact}>
              Update
            </button>
            <button className="cancel-btn" onClick={() => setEditingId(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* CONTACT LIST */}
      {contacts.map((c) => (
        <div className="contact-card glass" key={c._id}>
          <div>
            <div className="contact-name">{c.name}</div>
            <div className="contact-number">{c.number}</div>
          </div>

          <div className="contact-actions">
            <button
              className="edit-btn"
              onClick={() => {
                setEditingId(c._id);
                setEditName(c.name);
                setEditNumber(c.number);
                setEditEmail(c.email || "");
              }}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteContact(c._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
