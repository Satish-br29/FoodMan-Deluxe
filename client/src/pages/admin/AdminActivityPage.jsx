import { useState } from "react";
import { HiOutlineSearch, HiOutlineFilter } from "react-icons/hi";

// Mock Data for UI Preview
const mockLogs = [
  { id: 1, timestamp: "2026-06-23T14:30:00Z", action: "Changed Store Status to Closed", adminEmail: "admin@gmail.com", ip: "192.168.1.105", type: "CONFIG" },
  { id: 2, timestamp: "2026-06-23T12:15:00Z", action: "Updated Price of Full Veg Thali", adminEmail: "admin@gmail.com", ip: "192.168.1.105", type: "MENU" },
  { id: 3, timestamp: "2026-06-22T09:00:00Z", action: "Enabled Two-Factor Authentication", adminEmail: "admin@gmail.com", ip: "10.0.0.15", type: "SECURITY" },
  { id: 4, timestamp: "2026-06-21T18:45:00Z", action: "Cancelled Order #10042", adminEmail: "support@gmail.com", ip: "10.0.0.22", type: "ORDER" },
  { id: 5, timestamp: "2026-06-21T10:30:00Z", action: "Updated Delivery Fee to ₹40", adminEmail: "admin@gmail.com", ip: "192.168.1.105", type: "CONFIG" },
];

const AdminActivityPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("ALL");

  const filteredLogs = mockLogs.filter((log) => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) || log.adminEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "ALL" || log.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      <h1 className="section-title">System Activity Log</h1>
      <p className="section-subtitle">Audit trail of administrative actions.</p>

      <div className="glass" style={{ borderRadius: "16px", overflow: "hidden" }}>
        
        {/* Toolbar */}
        <div style={{ display: "flex", gap: "1rem", padding: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "250px", position: "relative" }}>
            <HiOutlineSearch style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
            <input
              type="text"
              placeholder="Search by action or admin email..."
              className="input-field"
              style={{ paddingLeft: "2.5rem" }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ position: "relative", minWidth: "150px" }}>
            <HiOutlineFilter style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)", pointerEvents: "none" }} />
            <select 
              className="input-field" 
              style={{ paddingLeft: "2.5rem", appearance: "none", cursor: "pointer" }}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="ALL">All Actions</option>
              <option value="SECURITY">Security</option>
              <option value="CONFIG">Configuration</option>
              <option value="MENU">Menu Updates</option>
              <option value="ORDER">Order Management</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", color: "var(--color-text-muted)", fontWeight: "600", textTransform: "uppercase" }}>Timestamp</th>
                <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", color: "var(--color-text-muted)", fontWeight: "600", textTransform: "uppercase" }}>Action Performed</th>
                <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", color: "var(--color-text-muted)", fontWeight: "600", textTransform: "uppercase" }}>Admin User</th>
                <th style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", color: "var(--color-text-muted)", fontWeight: "600", textTransform: "uppercase" }}>IP Address</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)", transition: "background 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.02)"} onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "1rem 1.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td style={{ padding: "1rem 1.5rem", fontSize: "0.95rem", fontWeight: "500", color: "var(--color-text)" }}>
                    {log.action}
                  </td>
                  <td style={{ padding: "1rem 1.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                    {log.adminEmail}
                  </td>
                  <td style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", color: "var(--color-text-muted)", fontFamily: "monospace" }}>
                    {log.ip}
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ padding: "3rem", textAlign: "center", color: "var(--color-text-muted)" }}>
                    No activity logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AdminActivityPage;
