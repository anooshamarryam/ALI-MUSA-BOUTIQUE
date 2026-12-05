
function Dashboard() {
  const stats = [
    {
      title: "Total Reviews",
      value: 25
    },
    {
      title: "Customer Inquiries",
      value: 12
    },
    {
      title: "Average Rating",
      value: "4.5/5"
    },
    {
      title: "Total Messages",
      value: 18
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome to Ali Musa Boutique Admin Panel.</p>

      <h2>Website Overview</h2>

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
    </div>
  );
}

export default Dashboard;
