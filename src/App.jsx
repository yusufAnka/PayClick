import { useState } from "react";
import HomeScreen from "./screens/HomeScreen";
import HistoryScreen from "./screens/HistoryScreen";
import CardsScreen from "./screens/CardsScreen";
import ProfileScreen from "./screens/ProfileScreen";

const tabs = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "history", label: "History", icon: "◷" },
  { id: "cards", label: "Cards", icon: "▣" },
  { id: "profile", label: "Profile", icon: "◉" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const screens = {
    home: <HomeScreen />,
    history: <HistoryScreen />,
    cards: <CardsScreen />,
    profile: <ProfileScreen />,
  };

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      minHeight: "100vh", background: "#D8D4CC",
    }}>
      {/* Phone shell */}
      <div style={{
        width: 390, height: 800,
        background: "#F7F5F0",
        borderRadius: 44,
        boxShadow: "0 0 0 8px #1A1A1A, 0 28px 60px rgba(0,0,0,0.3)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}>
        {/* Status bar */}
        <div style={{ background: "#1A3C30", padding: "10px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>9:41</span>
          <div style={{ width: 90, height: 14, background: "#111", borderRadius: 7 }} />
          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: 1 }}>▲ ⬙ ■</span>
        </div>

        {/* Screen content */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {screens[activeTab]}
        </div>

        {/* Bottom nav */}
        <div style={{
          background: "#fff", borderTop: "1px solid #ECEAE5",
          display: "flex", justifyContent: "space-around",
          padding: "10px 0 18px", flexShrink: 0,
        }}>
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "none", border: "none", cursor: "pointer", padding: "0 14px" }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: activeTab === tab.id ? "#1A3C3018" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 17,
                color: activeTab === tab.id ? "#1A3C30" : "#BBBBBB",
                transition: "all 0.15s",
              }}>
                {tab.icon}
              </div>
              <span style={{ fontSize: 10, color: activeTab === tab.id ? "#1A3C30" : "#BBBBBB", fontWeight: activeTab === tab.id ? 600 : 400 }}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
