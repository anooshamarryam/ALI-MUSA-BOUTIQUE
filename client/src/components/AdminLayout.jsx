import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { title: "Admin Dashboard", icon: "⌂", path: "/admin/dashboard" },
    { title: "Manage Dashboard", icon: "▦", path: "/admin/manage-dashboard" },
    { title: "Manage Products", icon: "◇", path: "/admin/products" },
    { title: "Manage Categories", icon: "▤", path: "/admin/categories" },
    { title: "Manage Orders", icon: "▣", path: "/admin/orders" },
    { title: "Manage Customers", icon: "♙", path: "/admin" },
    { title: "Manage Reviews", icon: "☆", path: "/admin/reviews" },
    { title: "Manage Inquiries", icon: "✉", path: "/admin/inquiries" },
  ];

  const isMainDashboard =
    location.pathname === "/admin/dashboard" ||
    location.pathname === "/admin/manage-dashboard";

  return (
    <div className="admin-layout">
      {/* Hamburger Button */}
      <button
        className="admin-menu-toggle"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open admin navigation"
      >
        ☰
      </button>

      {/* Dark Background Overlay */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="admin-sidebar-header">
          <div>
            <h2>ALI MUSA</h2>
            <p>ADMINISTRATION</p>
          </div>

          <button
            className="admin-sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close admin navigation"
          >
            ×
          </button>
        </div>

        <div className="admin-sidebar-label">WEBSITE MANAGEMENT</div>

        <nav className="admin-sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={
                location.pathname === item.path
                  ? "admin-sidebar-link active"
                  : "admin-sidebar-link"
              }
            >
              <span className="admin-sidebar-icon">{item.icon}</span>
              <span>{item.title}</span>
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          Ali Musa Boutique
          <span>Management Panel</span>
        </div>
      </aside>

      {/* Page Content */}
      <div className="admin-layout-content">
        {!isMainDashboard && (
          <div className="admin-page-back-bar">
            <button
              onClick={() => navigate("/admin/manage-dashboard")}
              className="admin-page-back-button"
            >
              ← Back to Manage Dashboard
            </button>
          </div>
        )}

        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
