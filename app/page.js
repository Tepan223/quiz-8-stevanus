'use client'
import Header from "./components/Header";
import Form from "./components/Form";
import Footer from "./components/Footer";
import { UserProvider } from "./contexts/UserContext";

export default function App() {
  return (
    <UserProvider>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f9fafb",
          fontFamily: "Poppins, sans-serif",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Header />
        <Form />
        <Footer />
      </div>
    </UserProvider>
  );
}
