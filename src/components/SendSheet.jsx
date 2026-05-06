import { useState } from "react";
import { contacts, transferQuickAmounts } from "../data/mockData";
import { formatNGN } from "../utils/format";
import BottomSheet from "./BottomSheet";

export default function SendSheet({ onClose }) {
  const [step, setStep] = useState("pick"); // pick | amount | confirm | done
  const [recipient, setRecipient] = useState(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  function handleSend() {
    setStep("done");
  }

  if (step === "done") {
    return (
      <BottomSheet title="" onClose={onClose}>
        <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#EDF6EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px" }}>✓</div>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#1A1A1A", marginBottom: 6 }}>Transfer successful</div>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>You sent</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#1A7A2E", marginBottom: 4 }}>{formatNGN(amount)}</div>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 28 }}>to {recipient?.name}</div>
          <button onClick={onClose} style={btnStyle("#1A7A2E")}>Done</button>
        </div>
      </BottomSheet>
    );
  }

  return (
    <BottomSheet title={step === "pick" ? "Send money" : step === "amount" ? "Enter amount" : "Confirm"} onClose={onClose}>
      {step === "pick" && (
        <>
          <p style={labelStyle}>Recent</p>
          {contacts.map((c) => (
            <div key={c.id} onClick={() => { setRecipient(c); setStep("amount"); }} style={rowStyle}>
              <div style={avatarStyle(c.color)}>{c.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "#999" }}>{c.bank} · {c.number}</div>
              </div>
              <span style={{ color: "#CCC", fontSize: 18 }}>›</span>
            </div>
          ))}
        </>
      )}

      {step === "amount" && recipient && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#F7F5F2", borderRadius: 12, padding: "10px 14px", marginBottom: 20 }}>
            <div style={avatarStyle(recipient.color, 36)}>{recipient.initials}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>{recipient.name}</div>
              <div style={{ fontSize: 11, color: "#999" }}>{recipient.bank}</div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 36, fontWeight: 700, color: "#1A1A1A", letterSpacing: -1 }}>
              {amount ? formatNGN(amount) : "₦0"}
            </div>
          </div>

          <input
            type="number" placeholder="Amount" value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={inputStyle}
          />

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
            {transferQuickAmounts.map((q) => (
              <button key={q} onClick={() => setAmount(String(q))}
                style={{ padding: "6px 12px", border: "1px solid #E0DDD8", borderRadius: 20, background: "#fff", fontSize: 12, color: "#555", cursor: "pointer" }}>
                {formatNGN(q)}
              </button>
            ))}
          </div>

          <input
            type="text" placeholder="Add a note (optional)" value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ ...inputStyle, marginBottom: 20 }}
          />

          <button
            onClick={() => amount && setStep("confirm")}
            style={btnStyle(amount ? "#1A7A2E" : "#D0CCC6")}
          >
            Continue
          </button>
        </>
      )}

      {step === "confirm" && recipient && (
        <>
          <div style={{ background: "#F7F5F2", borderRadius: 16, padding: 18, marginBottom: 20 }}>
            {[
              ["To", recipient.name],
              ["Bank", recipient.bank],
              ["Account", recipient.number],
              ["Amount", formatNGN(amount)],
              note && ["Note", note],
            ].filter(Boolean).map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 13, color: "#888" }}>{k}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: k === "Amount" ? "#1A7A2E" : "#1A1A1A" }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <button onClick={() => setStep("amount")} style={btnStyle("#F2F0EC", "#555")}>Back</button>
            <button onClick={handleSend} style={btnStyle("#1A7A2E")}>Send ✓</button>
          </div>
        </>
      )}
    </BottomSheet>
  );
}

const labelStyle = { fontSize: 11, color: "#AAA", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 };
const rowStyle = { display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: "1px solid #F2F0EC", cursor: "pointer" };
const inputStyle = { width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #E0DDD8", fontSize: 15, marginBottom: 12, boxSizing: "border-box", outline: "none", fontFamily: "inherit" };
const avatarStyle = (color, size = 42) => ({ width: size, height: size, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size > 38 ? 14 : 12, fontWeight: 700, color: "#fff", flexShrink: 0 });
const btnStyle = (bg, color = "#fff") => ({ width: "100%", padding: "14px", background: bg, border: "none", borderRadius: 14, fontSize: 15, fontWeight: 600, color, cursor: "pointer", fontFamily: "inherit" });
