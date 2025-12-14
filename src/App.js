import React from "react";

function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#f3f4f6" }}>
      <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: "12px", width: "360px", textAlign: "center" }}>
        <h1>My Landing Page</h1>
        <p>This landing page is built using React.js.</p>
        <button style={{ padding: "10px 20px", backgroundColor: "#2563eb", color: "#fff", border: "none", borderRadius: "8px" }}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
