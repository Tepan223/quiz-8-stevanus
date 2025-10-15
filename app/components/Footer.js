'use client';
import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

export default function Footer() {
  const { username } = useContext(UserContext);

  return (
    <footer
      style={{
        background: "#f3f4f6",
        color: "#374151",
        padding: "15px 0",
        marginTop: "40px",
        borderTop: "1px solid #e5e7eb",
      }}
    >
      <p>Logged in as <strong>{username}</strong></p>
      <p style={{ fontSize: "0.9rem", opacity: 0.6 }}>
        © 2025 React Context Demo
      </p>
    </footer>
  );
}
