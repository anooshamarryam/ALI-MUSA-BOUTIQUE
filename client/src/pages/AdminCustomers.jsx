import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./AdminCustomers.css";

function AdminCustomers() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchCustomers = async () => {
    try {
      const response = await api.get("/users");
      setCustomers(response.data.users || response.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const customerList = customers.filter(
    (customer) => customer.role !== "admin",
  );

  const filteredCustomers = customerList.filter((customer) => {
    const searchText = search.toLowerCase();

    return (
      customer.name?.toLowerCase().includes(searchText) ||
      customer.email?.toLowerCase().includes(searchText)
    );
  });

  const totalCustomers = customerList.length;

  const activeCustomers = customerList.filter(
    (customer) => customer.isActive,
  ).length;

  const inactiveCustomers = totalCustomers - activeCustomers;

  const handleStatusChange = async (customer) => {
    try {
      setUpdatingId(customer._id);
      setMessage("");
      setError("");

      await api.patch(`/users/${customer._id}/status`, {
        isActive: !customer.isActive,
      });

      setMessage("Customer status updated successfully!");
      await fetchCustomers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update customer status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  if (error && customers.length === 0) {
    return <p>{error}</p>;
  }

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>ALI MUSA</h2>
        <p className="sidebar-subtitle">BOUTIQUE ADMIN</p>

        <nav>
          <Link to="/admin" className="active-link">
            Dashboard
          </Link>

          <Link to="/admin">Customers</Link>

          <Link to="/admin/products">Manage Products</Link>
        </nav>

        <div className="sidebar-footer">
          <p>Fashion, Your Style!</p>

          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to ALI MUSA BOUTIQUE Admin Panel</p>
          </div>

          <span className="admin-badge">Administrator</span>
        </header>

        <section className="stats-container">
          <div className="stat-card">
            <p>Total Customers</p>
            <h2>{totalCustomers}</h2>
          </div>

          <div className="stat-card active-card">
            <p>Active Customers</p>
            <h2>{activeCustomers}</h2>
          </div>

          <div className="stat-card inactive-card">
            <p>Inactive Customers</p>
            <h2>{inactiveCustomers}</h2>
          </div>
        </section>

        <section className="customer-section">
          <div className="customer-heading">
            <div>
              <h2>Customer Management</h2>
              <p>View and manage registered customers.</p>
            </div>

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="customer-search"
            />
          </div>

          {message && <p className="success-message">{message}</p>}
          {error && <p className="error-message">{error}</p>}

          <div className="table-wrapper">
            <table className="customer-table">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Email Address</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Details</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td colSpan="6">No customers found.</td>
                  </tr>
                ) : (
                  filteredCustomers.map((customer) => (
                    <tr key={customer._id}>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.role}</td>

                      <td>
                        <span
                          className={
                            customer.isActive
                              ? "status-active"
                              : "status-inactive"
                          }
                        >
                          {customer.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td>
                        <Link
                          to={`/admin/customers/${customer._id}`}
                          className="view-details-btn"
                        >
                          View Details
                        </Link>
                      </td>

                      <td>
                        <button
                          className={
                            customer.isActive
                              ? "deactivate-btn"
                              : "activate-btn"
                          }
                          onClick={() => handleStatusChange(customer)}
                          disabled={updatingId === customer._id}
                        >
                          {updatingId === customer._id
                            ? "Updating..."
                            : customer.isActive
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminCustomers;
