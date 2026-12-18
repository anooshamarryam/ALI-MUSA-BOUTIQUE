
import { useEffect, useState } from "react";

function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/inquiries"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch inquiries");
        }

        const data = await response.json();

        setInquiries(data);

      } catch (error) {
        console.log("Inquiries Error:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customer Inquiries</h1>

      {loading ? (
        <p>Loading inquiries...</p>
      ) : inquiries.length === 0 ? (
        <p>No customer inquiries found.</p>
      ) : (
        inquiries.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px"
            }}
          >
            <h3>{item.name}</h3>

            <p>
              <strong>Email:</strong> {item.email}
            </p>

            <p>
              <strong>Subject:</strong> {item.subject}
            </p>

            <p>
              <strong>Message:</strong> {item.message}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Inquiries;
