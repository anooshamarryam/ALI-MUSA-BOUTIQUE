
import { useEffect, useState } from "react";

function Dashboard() {
  const [reviews, setReviews] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const reviewResponse = await fetch(
          "http://localhost:5000/api/reviews"
        );

        const inquiryResponse = await fetch(
          "http://localhost:5000/api/inquiries"
        );

        if (!reviewResponse.ok || !inquiryResponse.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const reviewData = await reviewResponse.json();
        const inquiryData = await inquiryResponse.json();

        setReviews(reviewData);
        setInquiries(inquiryData);

      } catch (error) {
        console.log("Dashboard Error:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalReviews = reviews.length;

  const totalInquiries = inquiries.length;

  const averageRating =
    totalReviews === 0
      ? "0.0/5"
      : (
          reviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / totalReviews
        ).toFixed(1) + "/5";

  const stats = [
    {
      title: "Total Reviews",
      value: totalReviews
    },
    {
      title: "Customer Inquiries",
      value: totalInquiries
    },
    {
      title: "Average Rating",
      value: averageRating
    },
    {
      title: "Total Messages",
      value: totalInquiries
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      <p>Welcome to Ali Musa Boutique Admin Panel.</p>

      <h2>Website Overview</h2>

      {loading ? (
        <p>Loading dashboard data...</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px"
          }}
        >
          {stats.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid gray",
                padding: "20px",
                width: "180px",
                borderRadius: "8px"
              }}
            >
              <h3>{item.title}</h3>
              <h2>{item.value}</h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
