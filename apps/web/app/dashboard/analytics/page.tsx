export default function Analytics() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Analytics</h1>
      <p>View your business analytics and insights</p>
      
      <div style={{ marginTop: "30px" }}>
        <h2>Revenue Trends</h2>
        <div style={{ 
          border: "1px solid #ddd", 
          padding: "20px", 
          borderRadius: "8px",
          height: "300px",
          backgroundColor: "#f9f9f9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <p style={{ color: "#999" }}>Chart will be displayed here</p>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Key Metrics</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
          <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
            <h3>Average Order Value</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>$0</p>
            <p style={{ color: "#999", fontSize: "14px" }}>No data yet</p>
          </div>
          <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
            <h3>Conversion Rate</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>0%</p>
            <p style={{ color: "#999", fontSize: "14px" }}>No data yet</p>
          </div>
          <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
            <h3>Total Profit</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>$0</p>
            <p style={{ color: "#999", fontSize: "14px" }}>No data yet</p>
          </div>
          <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
            <h3>Profit Margin</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>0%</p>
            <p style={{ color: "#999", fontSize: "14px" }}>No data yet</p>
          </div>
        </div>
      </div>
    </div>
  );
}
