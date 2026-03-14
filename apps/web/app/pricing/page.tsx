export default function Pricing() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Pricing Plans</h1>
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "40px" }}>
        Choose the perfect plan for your e-commerce business
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px" }}>
        
        {/* Free Plan */}
        <div style={{ 
          border: "1px solid #ddd", 
          padding: "30px", 
          borderRadius: "8px",
          textAlign: "center"
        }}>
          <h2>Free</h2>
          <p style={{ fontSize: "32px", fontWeight: "bold", margin: "20px 0" }}>$0</p>
          <p style={{ color: "#666", marginBottom: "20px" }}>Forever free</p>
          <button style={{ 
            padding: "10px 20px", 
            backgroundColor: "#ddd", 
            border: "none", 
            borderRadius: "5px",
            cursor: "pointer",
            marginBottom: "20px",
            width: "100%"
          }}>
            Get Started
          </button>
          <ul style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Basic Dashboard</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ 1 Product</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✗ Analytics</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✗ AI Insights</li>
          </ul>
        </div>

        {/* Pro Plan */}
        <div style={{ 
          border: "2px solid #007bff", 
          padding: "30px", 
          borderRadius: "8px",
          textAlign: "center",
          backgroundColor: "#f0f8ff",
          transform: "scale(1.05)"
        }}>
          <span style={{ 
            backgroundColor: "#007bff", 
            color: "white", 
            padding: "5px 10px", 
            borderRadius: "20px",
            fontSize: "12px"
          }}>POPULAR</span>
          <h2 style={{ marginTop: "15px" }}>Pro</h2>
          <p style={{ fontSize: "32px", fontWeight: "bold", margin: "20px 0" }}>25,000 XOF</p>
          <p style={{ color: "#666", marginBottom: "20px" }}>One-time payment</p>
          <button style={{ 
            padding: "10px 20px", 
            backgroundColor: "#007bff", 
            color: "white",
            border: "none", 
            borderRadius: "5px",
            cursor: "pointer",
            marginBottom: "20px",
            width: "100%"
          }}>
            Coming Soon
          </button>
          <ul style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Full Dashboard</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Unlimited Products</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Advanced Analytics</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ AI Insights</li>
          </ul>
        </div>

        {/* Enterprise Plan */}
        <div style={{ 
          border: "1px solid #ddd", 
          padding: "30px", 
          borderRadius: "8px",
          textAlign: "center"
        }}>
          <h2>Enterprise</h2>
          <p style={{ fontSize: "32px", fontWeight: "bold", margin: "20px 0" }}>Custom</p>
          <p style={{ color: "#666", marginBottom: "20px" }}>Contact us</p>
          <button style={{ 
            padding: "10px 20px", 
            backgroundColor: "#28a745", 
            color: "white",
            border: "none", 
            borderRadius: "5px",
            cursor: "pointer",
            marginBottom: "20px",
            width: "100%"
          }}>
            Contact Sales
          </button>
          <ul style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Everything in Pro</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Priority Support</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Custom Integration</li>
            <li style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>✓ Dedicated Account</li>
          </ul>
        </div>
      </div>
    </div>
  );
}