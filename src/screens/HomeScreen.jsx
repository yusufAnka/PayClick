import { useState } from "react";
import { currentUser, accounts, transactions, totalBalance } from "../data/mockData";
import { formatNGN, groupByDay } from "../utils/format";
import { ArewaBg } from "../components/ArewaBg";
import ArewaBorder from "../components/ArewaBg";
import SendSheet from "../components/SendSheet";
import RequestSheet from "../components/RequestSheet";
import AirtimeSheet from "../components/AirtimeSheet";
import BillsSheet from "../components/BillsSheet";

const quickActions = [
  { id: "send", label: "Send", icon: "↑", color: "#1A7A2E" },
  { id: "request", label: "Request", icon: "↓", color: "#1A56C4" },
  { id: "airtime", label: "Airtime", icon: "☎", color: "#C85A00" },
  { id: "bills", label: "Bills", icon: "⚡", color: "#C44B6B" },
];

export default function HomeScreen() {
  const [showBalance, setShowBalance] = useState(true);
  const [activeSheet, setActiveSheet] = useState(null);

  const grouped = groupByDay(transactions);
  const recentDays = Object.keys(grouped).slice(0, 2);

  return (
    <>
      <div style={{ overflowY: "auto", flex: 1 }}>
        {/* Header */}
        <div style={{ background: "#1A3C30", padding: "14px 22px 44px", position: "relative", overflow: "hidden" }}>
          <ArewaBg opacity={0.08} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
              <div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginBottom: 2 }}>Good morning</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>{currentUser.firstName} 👋</div>
              </div>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff" }}>
                {currentUser.avatar}
              </div>
            </div>

            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 4, letterSpacing: 0.5 }}>
              Total balance across all banks
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 30, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>
                {showBalance ? formatNGN(totalBalance) : "₦ ••••••"}
              </div>
              <button
                onClick={() => setShowBalance(!showBalance)}
                style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "rgba(255,255,255,0.7)", fontSize: 11, padding: "4px 10px", borderRadius: 20, cursor: "pointer" }}
              >
                {showBalance ? "Hide" : "Show"}
              </button>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
              {accounts.length} accounts linked
            </div>
          </div>
        </div>

        {/* Main content card */}
        <div style={{ background: "#F7F5F0", borderRadius: "20px 20px 0 0", marginTop: -20, position: "relative", zIndex: 2 }}>
          <ArewaBorder style={{ borderRadius: "20px 20px 0 0" }} />

          {/* Quick actions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, padding: "20px 16px 0" }}>
            {quickActions.map((a) => (
              <button key={a.id} onClick={() => setActiveSheet(a.id)}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, padding: "14px 4px", background: "#fff", border: "1px solid #ECEAE5", borderRadius: 16, cursor: "pointer" }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: a.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, color: a.color, fontWeight: 700 }}>
                  {a.icon}
                </div>
                <span style={{ fontSize: 11, color: "#555", fontWeight: 500 }}>{a.label}</span>
              </button>
            ))}
          </div>

          {/* Accounts */}
          <div style={{ padding: "22px 16px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>My accounts</span>
              <span style={{ fontSize: 12, color: "#C85A00", cursor: "pointer" }}>See all</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {accounts.map((acc) => (
                <div key={acc.id} style={{ background: acc.color, borderRadius: 16, padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: acc.textColor }}>{acc.bank}</div>
                      <div style={{ fontSize: 12, color: acc.textColor + "99" }}>{acc.number}</div>
                    </div>
                    <span style={{ fontSize: 11, color: acc.textColor, background: acc.textColor + "18", padding: "3px 10px", borderRadius: 20, fontWeight: 500 }}>
                      {acc.type}
                    </span>
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: acc.textColor }}>
                    {showBalance ? formatNGN(acc.balance) : "₦ •••••"}
                  </div>
                </div>
              ))}

              <div style={{ border: "1.5px dashed #D5D0C8", borderRadius: 16, padding: "14px 16px", textAlign: "center", cursor: "pointer" }}>
                <span style={{ fontSize: 13, color: "#999" }}>+ Link another bank</span>
              </div>
            </div>
          </div>

          {/* Recent transactions */}
          <div style={{ padding: "22px 16px 100px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>Recent transactions</span>
              <span style={{ fontSize: 12, color: "#C85A00", cursor: "pointer" }}>All</span>
            </div>

            <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden" }}>
              {recentDays.map((day, di) => (
                <div key={day}>
                  <div style={{ fontSize: 11, color: "#AAA", padding: "10px 16px 4px", background: "#FAFAF8" }}>{day}</div>
                  {grouped[day].map((tx, i, arr) => (
                    <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", borderBottom: i < arr.length - 1 || di < recentDays.length - 1 ? "1px solid #F2F0EC" : "none" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1A1A" }}>{tx.label}</div>
                        <div style={{ fontSize: 12, color: "#AAA" }}>{tx.bank} · {tx.time}</div>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: tx.type === "credit" ? "#1A7A2E" : "#1A1A1A" }}>
                        {tx.type === "credit" ? "+" : "-"}{formatNGN(tx.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sheets */}
      {activeSheet === "send" && <SendSheet onClose={() => setActiveSheet(null)} />}
      {activeSheet === "request" && <RequestSheet onClose={() => setActiveSheet(null)} />}
      {activeSheet === "airtime" && <AirtimeSheet onClose={() => setActiveSheet(null)} />}
      {activeSheet === "bills" && <BillsSheet onClose={() => setActiveSheet(null)} />}
    </>
  );
}
