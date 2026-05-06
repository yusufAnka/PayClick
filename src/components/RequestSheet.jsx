import { useState } from "react";
import { contacts } from "../data/mockData";
import { formatNGN } from "../utils/format";
import BottomSheet from "./BottomSheet";

export default function RequestSheet({ onClose }) {
  const [step, setStep] = useState("pick");
  const [recipient, setRecipient] = useState(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <BottomSheet title="" onClose={onClose}>
        <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#EAF1FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 16px" }}>📨</div>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#1A1A1A", marginBottom: 6 }}>Request sent</div>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>You requested {formatNGN(amount)} from</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#1A1A1A", marginBottom: 28 }}>{recipient?.name}</div>
          <button onClick={onClose} style={btn("#1A56C4")}>Done</button>
        </div>
      </BottomSheet>
    );
  }

  return (
    <BottomSheet title={step === "pick" ? "Request money" : "Amount"} onClose={onClose}>
      {step === "pick" && (
        <>
          <p style={label}>Who are you requesting from?</p>
          {contacts.map((c) => (
            <div key={c.id} onClick={() => { setRecipient(c); setStep("amount"); }} style={row}>
              <div style={avatar(c.color)}>{c.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "#999" }}>{c.bank}</div>
              </div>
              <span style={{ color: "#CCC", fontSize: 18 }}>›</span>
            </div>
          ))}
        </>
      )}

      {step === "amount" && recipient && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#F7F5F2", borderRadius: 12, padding: "10px 14px", marginBottom: 20 }}>
            <div style={avatar(recipient.color, 36)}>{recipient.initials}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{recipient.name}</div>
              <div style={{ fontSize: 11, color: "#999" }}>{recipient.bank}</div>
            </div>
          </div>
          <input type="number" placeholder="Amount (₦)" value={amount} onChange={(e) => setAmount(e.target.value)} style={input} />
          <input type="text" placeholder="Reason (optional)" value={note} onChange={(e) => setNote(e.target.value)} style={{ ...input, marginBottom: 20 }} />
          <button onClick={() => amount && setDone(true)} style={btn(amount ? "#1A56C4" : "#D0CCC6")}>Send request</button>
        </>
      )}
    </BottomSheet>
  );
}

const label = { fontSize: 13, color: "#888", marginBottom: 12 };
const row = { display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: "1px solid #F2F0EC", cursor: "pointer" };
const input = { width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #E0DDD8", fontSize: 15, marginBottom: 12, boxSizing: "border-box", outline: "none", fontFamily: "inherit" };
const avatar = (color, size = 42) => ({ width: size, height: size, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0 });
const btn = (bg) => ({ width: "100%", padding: "14px", background: bg, border: "none", borderRadius: 14, fontSize: 15, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "inherit" });
