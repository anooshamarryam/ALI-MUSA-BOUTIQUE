import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Products from "./pages/Products";

import AdminCustomers from "./pages/AdminCustomers";
import CustomerDetails from "./pages/CustomerDetails";
import ManageProducts from "./pages/ManageProducts";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

function Home() {
  return (
    <div>
      <h1>Welcome to ALI MUSA BOUTIQUE</h1>
      <p>Your Fashion, Your Style!</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Customer Products Page */}
      <Route path="/products" element={<Products />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminCustomers />} />

        <Route path="/admin/customers/:id" element={<CustomerDetails />} />

        <Route path="/admin/products" element={<ManageProducts />} />
      </Route>
    </Routes>
  );
}

export default App;
