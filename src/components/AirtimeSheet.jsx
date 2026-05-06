import { useState } from "react";
import { airtimeNetworks, airtimeQuickAmounts } from "../data/mockData";
import { formatNGN } from "../utils/format";
import BottomSheet from "./BottomSheet";

export default function AirtimeSheet({ onClose }) {
  const [network, setNetwork] = useState(null);
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <BottomSheet title="" onClose={onClose}>
        <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#FFF3E8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px" }}>☎</div>
          <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>Airtime sent!</div>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>{formatNGN(amount)} {network?.name} airtime</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A", marginBottom: 28 }}>{phone}</div>
          <button onClick={onClose} style={btn("#C85A00")}>Done</button>
        </div>
      </BottomSheet>
    );
  }

  const ready = network && phone.length >= 11 && amount;

  return (
    <BottomSheet title="Buy airtime" onClose={onClose}>
      <p style={label}>Select network</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 20 }}>
        {airtimeNetworks.map((n) => (
          <button key={n.id} onClick={() => setNetwork(n)}
            style={{ padding: "12px 6px", border: `2px solid ${network?.id === n.id ? n.color : "#E0DDD8"}`, borderRadius: 12, background: network?.id === n.id ? n.color + "18" : "#fff", cursor: "pointer", fontSize: 11, fontWeight: 600, color: "#1A1A1A", fontFamily: "inherit" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: n.color, margin: "0 auto 6px", opacity: 0.85 }} />
            {n.name}
          </button>
        ))}
      </div>

      <input
        type="tel" placeholder="Phone number" value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={input}
      />

      <p style={label}>Amount</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {airtimeQuickAmounts.map((q) => (
          <button key={q} onClick={() => setAmount(String(q))}
            style={{ padding: "8px 14px", border: `1.5px solid ${amount === String(q) ? "#C85A00" : "#E0DDD8"}`, borderRadius: 20, background: amount === String(q) ? "#FFF3E8" : "#fff", fontSize: 13, color: amount === String(q) ? "#C85A00" : "#555", cursor: "pointer", fontWeight: amount === String(q) ? 600 : 400 }}>
            {formatNGN(q)}
          </button>
        ))}
      </div>

      <input
        type="number" placeholder="Or enter custom amount" value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ ...input, marginBottom: 20 }}
      />

      <button onClick={() => ready && setDone(true)} style={btn(ready ? "#C85A00" : "#D0CCC6")}>
        {ready ? `Buy ₦${Number(amount).toLocaleString()} airtime` : "Buy airtime"}
      </button>
    </BottomSheet>
  );
}

const label = { fontSize: 12, color: "#999", marginBottom: 8, letterSpacing: 0.5 };
const input = { width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #E0DDD8", fontSize: 15, marginBottom: 12, boxSizing: "border-box", outline: "none", fontFamily: "inherit" };
const btn = (bg) => ({ width: "100%", padding: "14px", background: bg, border: "none", borderRadius: 14, fontSize: 15, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "inherit" });
