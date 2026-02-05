function ContactCard() {
  const email = "alex@alexhernandez.com";
  const phone = "(123) 456-7890";

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        backgroundColor: "#f7ca7c",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "12px" }}>
        Contact Information
      </h2>
      <p style={{ fontSize: "16px", color: "#555", margin: "4px 0" }}>
        Email: {email}
      </p>
      <p style={{ fontSize: "16px", color: "#555", margin: "4px 0" }}>
        Phone: {phone}
      </p>
    </div>
  );
}

export default ContactCard;
