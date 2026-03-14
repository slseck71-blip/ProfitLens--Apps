import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#333",
      padding: "15px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white"
    }}>
      <div style={{ fontSize: "24px", fontWeight: "bold" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          ProfitLens
        </Link>
      </div>
      
      <div style={{ display: "flex", gap: "30px" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>
        <Link href="/dashboard" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </Link>
        <Link href="/dashboard/products" style={{ color: "white", textDecoration: "none" }}>
          Products
        </Link>
        <Link href="/dashboard/analytics" style={{ color: "white", textDecoration: "none" }}>
          Analytics
        </Link>
      </div>
    </nav>
  );
}