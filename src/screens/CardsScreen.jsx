import { currentUser, accounts } from "../data/mockData";
import { formatNGN } from "../utils/format";
import { ArewaBg } from "../components/ArewaBg";
import ArewaBorder from "../components/ArewaBg";

export default function CardsScreen() {
  return (
    <div style={{ overflowY: "auto", flex: 1 }}>
      <div style={{ background: "#1A3C30", padding: "14px 22px 30px", position: "relative", overflow: "hidden" }}>
        <ArewaBg opacity={0.08} />
        <div style={{ position: "relative", zIndex: 1, fontSize: 18, fontWeight: 700, color: "#fff" }}>My cards</div>
      </div>

      <div style={{ background: "#F7F5F0", borderRadius: "20px 20px 0 0", marginTop: -12, position: "relative", zIndex: 2 }}>
        <ArewaBorder style={{ borderRadius: "20px 20px 0 0" }} />
        <div style={{ padding: "20px 16px 100px" }}>

          {/* Virtual card */}
          <div style={{ background: "#1A3C30", borderRadius: 20, padding: "22px 22px 18px", marginBottom: 16, position: "relative", overflow: "hidden" }}>
            <ArewaBg opacity={0.12} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 28 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", letterSpacing: 0.5 }}>PayClick</span>
                <div style={{ display: "flex" }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#FFC300", opacity: 0.9 }} />
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#E8001C", opacity: 0.85, marginLeft: -8 }} />
                </div>
              </div>
              <div style={{ fontFamily: "monospace", fontSize: 14, color: "rgba(255,255,255,0.7)", letterSpacing: 3, marginBottom: 20 }}>
                •••• •••• •••• 4421
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase" }}>Card holder</div>
                  <div style={{ fontSize: 12, color: "#fff", fontWeight: 600, marginTop: 2 }}>{currentUser.name.toUpperCase()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase" }}>Expires</div>
                  <div style={{ fontSize: 12, color: "#fff", fontWeight: 600, marginTop: 2 }}>09 / 28</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            <div style={{ background: "#FDF1EE", borderRadius: 14, padding: "14px" }}>
              <div style={{ fontSize: 11, color: "#C44B6B", fontWeight: 600, marginBottom: 6 }}>↑ Spent</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#1A1A1A" }}>₦106,700</div>
              <div style={{ fontSize: 11, color: "#AAA", marginTop: 2 }}>this month</div>
            </div>
            <div style={{ background: "#EAF1FF", borderRadius: 14, padding: "14px" }}>
              <div style={{ fontSize: 11, color: "#1A56C4", fontWeight: 600, marginBottom: 6 }}>◷ Transactions</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#1A1A1A" }}>7</div>
              <div style={{ fontSize: 11, color: "#AAA", marginTop: 2 }}>this month</div>
            </div>
          </div>

          {/* Linked accounts as cards */}
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A", marginBottom: 12 }}>Linked accounts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {accounts.map((acc) => (
              <div key={acc.id} style={{ background: "#fff", borderRadius: 14, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #ECEAE5" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{acc.bank}</div>
                  <div style={{ fontSize: 12, color: "#AAA" }}>{acc.number}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: acc.textColor }}>{formatNGN(acc.balance)}</div>
                  <div style={{ fontSize: 11, color: "#AAA" }}>{acc.type}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ border: "1.5px dashed #D5D0C8", borderRadius: 14, padding: "14px", textAlign: "center", marginTop: 8, cursor: "pointer" }}>
            <span style={{ fontSize: 13, color: "#999" }}>+ Add a new card</span>
          </div>
        </div>
      </div>
    </div>
  );
}
