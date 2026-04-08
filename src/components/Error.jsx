import React from "react";
import Link from "next/link";

const Error = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <h1 style={{ fontSize: "80px", fontWeight: "bold", color: "#f97316" }}>404</h1>
      <p style={{ fontSize: "20px", color: "#555", marginBottom: "24px" }}>Page not found!</p>
      <Link href="/" style={{ backgroundColor: "#0f172a", color: "white", padding: "10px 24px", borderRadius: "8px", textDecoration: "none" }}>
        Go Home
      </Link>
    </div>
  );
};

export default Error;