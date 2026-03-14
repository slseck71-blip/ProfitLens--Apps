export default function Products() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Products</h1>
      <p>Manage your products and analytics</p>
      
      <div style={{ marginTop: "30px" }}>
        <button style={{ 
          padding: "10px 20px", 
          backgroundColor: "#007bff", 
          color: "white", 
          border: "none", 
          borderRadius: "5px", 
          cursor: "pointer",
          fontSize: "16px"
        }}>
          Add New Product
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Your Products</h2>
        <table style={{ 
          width: "100%", 
          borderCollapse: "collapse",
          border: "1px solid #ddd"
        }}>
          <thead style={{ backgroundColor: "#f5f5f5" }}>
            <tr>
              <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Price</th>
              <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Status</th>
              <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>No products yet</td>
              <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>-</td>
              <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>-</td>
              <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>-</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
