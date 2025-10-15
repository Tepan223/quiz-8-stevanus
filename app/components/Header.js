'use client';
import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

export default function Header() {
  const { username } = useContext(UserContext);

  return (
    <header
      style={{
        padding: "30px 0",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "2rem" }}>Welcome, {username}!</h1>
      <p style={{ opacity: 0.8 }}>React Context API Demo</p>
    </header>
  );
}
