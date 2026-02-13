function ChatbotIcon() {
  return (
    <div style={{
      position: "fixed",
      bottom: "20px",
      right: "20px",
      width: "60px",
      height: "60px",
      backgroundColor: "#2563eb",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      fontSize: "24px",
      cursor: "pointer",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    }}>
      💬
    </div>
  );
}

export default ChatbotIcon;
