import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Dashboard() {
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Convert API response into an array
  const getArray = (data, possibleKeys = []) => {
    if (Array.isArray(data)) {
      return data;
    }

    if (!data || typeof data !== "object") {
      return [];
    }

    for (const key of possibleKeys) {
      if (Array.isArray(data[key])) {
        return data[key];
      }
    }

    if (data.data) {
      return getArray(data.data, possibleKeys);
    }

    return [];
  };

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [reviewsResponse, inquiriesResponse] = await Promise.all([
          api.get("/reviews"),
          api.get("/inquiries"),
        ]);

        const reviewsData = getArray(reviewsResponse.data, ["reviews"]);

        const inquiriesData = getArray(inquiriesResponse.data, ["inquiries"]);

        setReviews(reviewsData);
        setInquiries(inquiriesData);
      } catch (err) {
        console.error(
          "Dashboard Error:",
          err.response?.status,
          err.response?.data || err.message,
        );

        setError(
          err.response?.data?.message ||
            "Dashboard data could not be loaded. Please check your connection.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate total reviews
  const totalReviews = reviews.length;

  // Calculate total inquiries
  const totalInquiries = inquiries.length;

  // Calculate average rating
  const validRatings = reviews
    .map((review) => Number(review.rating))
    .filter((rating) => Number.isFinite(rating) && rating > 0);

  const averageRating =
    validRatings.length > 0
      ? (
          validRatings.reduce((total, rating) => total + rating, 0) /
          validRatings.length
        ).toFixed(1)
      : "0.0";

  // Dashboard statistics
  const stats = [
    {
      title: "Total Reviews",
      value: totalReviews,
    },
    {
      title: "Customer Inquiries",
      value: totalInquiries,
    },
    {
      title: "Average Rating",
      value: `${averageRating}/5`,
    },
    {
      title: "Total Messages",
      value: totalInquiries,
    },
  ];

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        backgroundColor: "#f8f5ee",
        color: "#581c2c",
      }}
    >
      <h1
        style={{
          fontSize: "38px",
          marginBottom: "5px",
          color: "#581c2c",
        }}
      >
        Admin Dashboard
      </h1>

      <p
        style={{
          fontSize: "18px",
          color: "#35272a",
          marginBottom: "40px",
        }}
      >
        Welcome to Ali Musa Boutique Admin Panel.
      </p>

      <button
        onClick={() => navigate("/admin/manage-dashboard")}
        style={{
          backgroundColor: "#581c2c",
          color: "#fffdf8",
          padding: "20px 40px",
          border: "none",
          borderRadius: "10px",
          fontSize: "20px",
          fontWeight: "bold",
          cursor: "pointer",
          marginBottom: "38px",
        }}
      >
        Manage Dashboard →
      </button>

      <h2
        style={{
          fontSize: "30px",
          marginBottom: "5px",
          color: "#581c2c",
        }}
      >
        Website Overview
      </h2>

      {loading ? (
        <p>Loading dashboard data...</p>
      ) : error ? (
        <div
          style={{
            backgroundColor: "#fff0f0",
            color: "#a00000",
            padding: "15px",
            borderRadius: "8px",
            marginTop: "15px",
          }}
        >
          {error}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "30px",
            marginTop: "20px",
          }}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#fffdf8",
                border: "1px solid #e5d9c8",
                borderRadius: "12px",
                padding: "30px",
                minHeight: "165px",
                boxSizing: "border-box",
                boxShadow: "0 3px 10px rgba(0,0,0,0.04)",
              }}
            >
              <h3
                style={{
                  fontSize: "25px",
                  margin: "0 0 8px",
                  color: "#581c2c",
                }}
              >
                {stat.title}
              </h3>

              <p
                style={{
                  fontSize: "32px",
                  fontWeight: "bold",
                  margin: "0",
                  color: "#581c2c",
                }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
