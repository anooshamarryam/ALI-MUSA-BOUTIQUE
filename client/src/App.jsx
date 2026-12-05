
import ReviewSection from "./components/reviews/ReviewSection";
import Contact from "./pages/Contact";
import Dashboard from "./pages/admin/Dashboard";
import AdminReviews from "./pages/admin/Reviews";
import Inquiries from "./pages/admin/Inquiries";
import "./App.css";

function App() {
  return (
    <div>
      <h1>Ali Musa Boutique</h1>

      <hr />

      <Dashboard />

      <hr />

      <AdminReviews />

      <hr />

      <Inquiries />

      <hr />

      <Contact />

      <hr />

      <ReviewSection />
    </div>
  );
}

export default App;
