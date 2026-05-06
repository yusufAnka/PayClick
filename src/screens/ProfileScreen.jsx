import { currentUser } from "../data/mockData";
import { ArewaBg } from "../components/ArewaBg";

const menuItems = [
  { label: "Security settings", icon: "🔒" },
  { label: "Notifications", icon: "🔔" },
  { label: "Help & support", icon: "💬" },
  { label: "Rate PayClick", icon: "⭐" },
];

export default function ProfileScreen() {
  return (
    <div style={{ overflowY: "auto", flex: 1 }}>
      <div style={{ background: "#1A3C30", padding: "14px 22px 50px", position: "relative", overflow: "hidden" }}>
        <ArewaBg opacity={0.08} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 68, height: 68, borderRadius: "50%", background: "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 10 }}>
            {currentUser.avatar}
          </div>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#fff" }}>{currentUser.name}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 2 }}>{currentUser.phone}</div>
        </div>
      </div>

      <div style={{ background: "#F7F5F0", borderRadius: "20px 20px 0 0", marginTop: -20, padding: "20px 16px 100px", position: "relative", zIndex: 2 }}>

        {/* Account info */}
        <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", marginBottom: 12 }}>
          {[
            { label: "BVN status", value: "Verified ✓", color: "#1A7A2E" },
            { label: "KYC level", value: "Level 3 — Full access", color: "#1A7A2E" },
            { label: "Account type", value: "Personal" },
          ].map((item, i, arr) => (
            <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: i < arr.length - 1 ? "1px solid #F2F0EC" : "none" }}>
              <span style={{ fontSize: 13, color: "#888" }}>{item.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: item.color || "#1A1A1A" }}>{item.value}</span>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", marginBottom: 12 }}>
          {menuItems.map((item, i) => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: i < menuItems.length - 1 ? "1px solid #F2F0EC" : "none", cursor: "pointer" }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <span style={{ flex: 1, fontSize: 14, color: "#1A1A1A" }}>{item.label}</span>
              <span style={{ color: "#CCC" }}>›</span>
            </div>
          ))}
        </div>

        {/* Log out */}
        <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden" }}>
          <div style={{ padding: "14px 16px", cursor: "pointer", textAlign: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#C44B6B" }}>Log out</span>
          </div>
        </div>

        <div style={{ textAlign: "center", padding: "20px 0 0", fontSize: 11, color: "#CCC" }}>
          PayClick v1.0.0 · Built in Nigeria 🇳🇬
        </div>
      </div>
    </div>
  );
}
