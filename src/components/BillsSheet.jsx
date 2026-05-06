import { useState } from "react";
import { billCategories } from "../data/mockData";
import { formatNGN } from "../utils/format";
import BottomSheet from "./BottomSheet";

export default function BillsSheet({ onClose }) {
  const [category, setCategory] = useState(null);
  const [provider, setProvider] = useState("");
  const [meter, setMeter] = useState("");
  const [amount, setAmount] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <BottomSheet title="" onClose={onClose}>
        <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#EDF6EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px" }}>
            {category?.icon}
          </div>
          <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>Bill paid!</div>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>{provider}</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#1A7A2E", marginBottom: 28 }}>{formatNGN(amount)}</div>
          <button onClick={onClose} style={btn("#C44B6B")}>Done</button>
        </div>
      </BottomSheet>
    );
  }

  const ready = category && provider && amount;

  return (
    <BottomSheet title="Pay a bill" onClose={onClose}>
      {!category ? (
        <>
          <p style={label}>What are you paying for?</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {billCategories.map((c) => (
              <button key={c.id} onClick={() => setCategory(c)}
                style={{ padding: "18px 12px", border: "1.5px solid #E0DDD8", borderRadius: 16, background: "#fff", cursor: "pointer", textAlign: "center", fontFamily: "inherit" }}>
                <div style={{ fontSize: 26, marginBottom: 8 }}>{c.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>{c.label}</div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Back link */}
          <button onClick={() => { setCategory(null); setProvider(""); setMeter(""); setAmount(""); }}
            style={{ background: "none", border: "none", fontSize: 13, color: "#C44B6B", cursor: "pointer", padding: "0 0 16px", fontFamily: "inherit" }}>
            ← Back
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#F7F5F2", borderRadius: 12, padding: "10px 14px", marginBottom: 20 }}>
            <span style={{ fontSize: 22 }}>{category.icon}</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{category.label}</span>
          </div>

          <p style={label}>Provider</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
            {category.providers.map((p) => (
              <button key={p} onClick={() => setProvider(p)}
                style={{ padding: "12px 14px", border: `1.5px solid ${provider === p ? "#C44B6B" : "#E0DDD8"}`, borderRadius: 12, background: provider === p ? "#FDF1EE" : "#fff", fontSize: 14, color: provider === p ? "#C44B6B" : "#1A1A1A", cursor: "pointer", textAlign: "left", fontWeight: provider === p ? 600 : 400, fontFamily: "inherit" }}>
                {p}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder={category.id === "electricity" ? "Meter number" : category.id === "cable" ? "Smartcard / IUC number" : "Account / Customer ID"}
            value={meter}
            onChange={(e) => setMeter(e.target.value)}
            style={input}
          />

          <input
            type="number" placeholder="Amount (₦)" value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ ...input, marginBottom: 20 }}
          />

          <button onClick={() => ready && setDone(true)} style={btn(ready ? "#C44B6B" : "#D0CCC6")}>
            Pay {amount ? formatNGN(amount) : "bill"}
          </button>
        </>
      )}
    </BottomSheet>
  );
}

const label = { fontSize: 12, color: "#999", marginBottom: 8 };
const input = { width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #E0DDD8", fontSize: 15, marginBottom: 12, boxSizing: "border-box", outline: "none", fontFamily: "inherit" };
const btn = (bg) => ({ width: "100%", padding: "14px", background: bg, border: "none", borderRadius: 14, fontSize: 15, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "inherit" });
