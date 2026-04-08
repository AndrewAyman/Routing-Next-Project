import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div style={{ backgroundColor: "#0f172a", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link href="/" style={{ color: "#f97316", fontWeight: "bold", fontSize: "20px", textDecoration: "none" }}>
        MyShop
      </Link>
      <Link href="/categories" style={{ color: "white", textDecoration: "none", fontSize: "14px" }}>
        All Categories
      </Link>
    </div>
  );
};

export default Navbar;