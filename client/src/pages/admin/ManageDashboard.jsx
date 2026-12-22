import { Link } from "react-router-dom";

function ManageDashboard() {
  const managementOptions = [
    {
      title: "Manage Products",
      description: "Add, edit and manage boutique products.",
      icon: "🛍️",
      path: "/admin/products",
    },
    {
      title: "Manage Categories",
      description: "Create, update and manage product categories.",
      icon: "📂",
      path: "/admin/categories",
    },
    {
      title: "Manage Orders",
      description: "View customer orders and update delivery status.",
      icon: "📦",
      path: "/admin/orders",
    },
    {
      title: "Manage Customers",
      description: "View and manage registered customers.",
      icon: "👥",
      path: "/admin",
    },
    {
      title: "Manage Reviews",
      description: "View and manage customer reviews.",
      icon: "⭐",
      path: "/admin/reviews",
    },
    {
      title: "Manage Inquiries",
      description: "View customer questions and reply to messages.",
      icon: "✉️",
      path: "/admin/inquiries",
    },
  ];

  return (
    <div className="manage-dashboard-page">
      <div className="manage-dashboard-header">
        <div>
          <p className="manage-dashboard-subtitle">ALI MUSA BOUTIQUE</p>

          <h1>Manage Dashboard</h1>

          <p>
            Welcome to your administration panel. Manage your boutique website
            from one place.
          </p>
        </div>

        <Link to="/admin/dashboard" className="manage-dashboard-back">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="manage-dashboard-heading">
        <h2>Website Management</h2>
        <p>Select an option to manage your website.</p>
      </div>

      <div className="manage-dashboard-grid">
        {managementOptions.map((option) => (
          <Link
            to={option.path}
            className="manage-dashboard-card"
            key={option.title}
          >
            <div className="manage-dashboard-icon">{option.icon}</div>

            <h3>{option.title}</h3>

            <p>{option.description}</p>

            <span>Open Management →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ManageDashboard;
