import Sidebar from "../components/Sidebar";
import Composer from "../components/Composer";

export default function Home() {
  const cardStyle: React.CSSProperties = {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "16px",
    padding: "24px",
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: "256px", padding: "32px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "30px", fontWeight: "bold" }}>Dashboard</h1>
          <p style={{ color: "#9ca3af", marginTop: "4px" }}>
            Manage your social media presence
          </p>
        </div>

        {/* Stats Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div style={cardStyle}>
            <p style={{ color: "#9ca3af", fontSize: "14px" }}>Total Posts</p>
            <p style={{ fontSize: "30px", fontWeight: "bold", marginTop: "4px" }}>
              0
            </p>
          </div>
          <div style={cardStyle}>
            <p style={{ color: "#9ca3af", fontSize: "14px" }}>Scheduled</p>
            <p style={{ fontSize: "30px", fontWeight: "bold", marginTop: "4px" }}>
              0
            </p>
          </div>
          <div style={cardStyle}>
            <p style={{ color: "#9ca3af", fontSize: "14px" }}>Connected Accounts</p>
            <p style={{ fontSize: "30px", fontWeight: "bold", marginTop: "4px" }}>
              0
            </p>
          </div>
          <div style={cardStyle}>
            <p style={{ color: "#9ca3af", fontSize: "14px" }}>This Week</p>
            <p style={{ fontSize: "30px", fontWeight: "bold", marginTop: "4px" }}>
              0
            </p>
          </div>
        </div>

        {/* Composer Section */}
        <section>
          <h2
            style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px" }}
          >
            Quick Compose
          </h2>
          <Composer />
        </section>
      </main>
    </div>
  );
}
