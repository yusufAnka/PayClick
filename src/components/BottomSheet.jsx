export default function BottomSheet({ title, onClose, children }) {
  return (
    <div
      style={{
        position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)",
        zIndex: 50, display: "flex", alignItems: "flex-end", borderRadius: 40,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: "#fff", borderRadius: "24px 24px 40px 40px",
        width: "100%", maxHeight: "88%", overflowY: "auto",
        paddingBottom: 28,
      }}>
        {/* drag handle */}
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 6px" }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E0DDD8" }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 22px 16px" }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: "#1A1A1A" }}>{title}</span>
          <button
            onClick={onClose}
            style={{ background: "#F2F0EC", border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", fontSize: 16, color: "#555", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: "0 22px" }}>{children}</div>
      </div>
    </div>
  );
}
