
function Inquiries() {
  const inquiries = [
    {
      name: "Ali",
      email: "ali@gmail.com",
      message: "I want information about your new collection."
    },
    {
      name: "Sara",
      email: "sara@gmail.com",
      message: "Do you provide home delivery?"
    },
    {
      name: "Ahmed",
      email: "ahmed@gmail.com",
      message: "How can I track my order?"
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customer Inquiries</h1>

      {inquiries.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{item.name}</h3>
          <p>Email: {item.email}</p>
          <p>Message: {item.message}</p>
        </div>
      ))}
    </div>
  );
}

export default Inquiries;
