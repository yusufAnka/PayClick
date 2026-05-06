import { useState } from "react";
import { transactions, accounts } from "../data/mockData";
import { formatNGN, groupByDay } from "../utils/format";
import { ArewaBg } from "../components/ArewaBg";

const filters = ["All", ...accounts.map((a) => a.bank)];

export default function HistoryScreen() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? transactions : transactions.filter((t) => t.bank === active);
  const grouped = groupByDay(filtered);

  const totalIn = filtered.filter((t) => t.type === "credit").reduce((s, t) => s + t.amount, 0);
  const totalOut = filtered.filter((t) => t.type === "debit").reduce((s, t) => s + t.amount, 0);

  return (
    <div style={{ overflowY: "auto", flex: 1 }}>
      <div style={{ background: "#1A3C30", padding: "14px 22px 30px", position: "relative", overflow: "hidden" }}>
        <ArewaBg opacity={0.08} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 2 }}>All transactions</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>May 2026</div>
        </div>
      </div>

      <div style={{ background: "#F7F5F0", borderRadius: "20px 20px 0 0", marginTop: -12, padding: "16px 16px 0", position: "relative", zIndex: 2 }}>

        {/* Summary */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
          <div style={{ background: "#EDF6EE", borderRadius: 14, padding: "13px 14px" }}>
            <div style={{ fontSize: 11, color: "#1A7A2E", fontWeight: 600, marginBottom: 4 }}>↓ Money in</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#1A1A1A" }}>{formatNGN(totalIn)}</div>
          </div>
          <div style={{ background: "#FDF1EE", borderRadius: 14, padding: "13px 14px" }}>
            <div style={{ fontSize: 11, color: "#C44B6B", fontWeight: 600, marginBottom: 4 }}>↑ Money out</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#1A1A1A" }}>{formatNGN(totalOut)}</div>
          </div>
        </div>

        {/* Filter pills */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 14, scrollbarWidth: "none" }}>
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)}
              style={{ padding: "7px 16px", borderRadius: 20, border: "none", background: active === f ? "#1A3C30" : "#ECEAE5", color: active === f ? "#fff" : "#555", fontSize: 13, fontWeight: active === f ? 600 : 400, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0, fontFamily: "inherit" }}>
              {f}
            </button>
          ))}
        </div>

        {/* Transaction list */}
        <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", marginBottom: 100 }}>
          {Object.keys(grouped).length === 0 && (
            <div style={{ padding: 30, textAlign: "center", fontSize: 13, color: "#BBB" }}>No transactions</div>
          )}
          {Object.entries(grouped).map(([day, txs]) => (
            <div key={day}>
              <div style={{ fontSize: 11, color: "#AAA", padding: "10px 16px 4px", background: "#FAFAF8" }}>{day}</div>
              {txs.map((tx, i) => (
                <div key={tx.id} style={{ display: "flex", alignItems: "center", padding: "13px 16px", borderBottom: i < txs.length - 1 ? "1px solid #F2F0EC" : "none" }}>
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
          <div style={{ padding: 16, textAlign: "center" }}>
            <span style={{ fontSize: 13, color: "#1A56C4", cursor: "pointer" }}>Load more</span>
          </div>
        </div>
      </div>
    </div>
  );
}
