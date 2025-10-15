'use client';
import { useContext, useState } from "react";
import { UserContext } from "../contexts/UserContext";
export default function Form() {
  const { updateUsername } = useContext(UserContext);
  const [newName, setNewName] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    if (newName.trim() !== "") {
      updateUsername(newName);
      setNewName("");
    }
  };

  return (
    <div
      style={{
        margin: "40px auto",
        maxWidth: "400px",
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "15px" }}>
        Update Username
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter new username..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "10px",
            fontSize: "1rem",
          }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          
        >
          Save
        </button>
      </form>
    </div>
  );
}
