import Home from "./pages/Home";
import About from "./pages/About";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Transportation from "./pages/Transportation";
import Contact from "./pages/Contact";
import Notice from "./pages/Notice";
import Road from "./pages/Road";
import Login from "./pages/Login";

// Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import Trainees from "./pages/admin/Trainees";
import Drivers from "./pages/admin/Drivers";
import Buses from "./pages/admin/Buses";
import Schedules from "./pages/admin/Shedules";
import Roads from "./pages/admin/Roads";
import Trips from "./pages/admin/Trips";
import Notices from "./pages/admin/Notices";

// Trainee Pages
import Profile from "./pages/Trainee/Profile";
import TDashboard from "./pages/Trainee/Dashboard";

const App = () => {
  return (
    <Routes>
      {/* MAIN WEBSITE */}
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />

      <Route
        path="/about"
        element={
          <>
            <Navbar />
            <About />
            <Footer />
          </>
        }
      />

      <Route
        path="/transportation"
        element={
          <>
            <Navbar />
            <Transportation />
            <Footer />
          </>
        }
      />

      <Route
        path="/road"
        element={
          <>
            <Navbar />
            <Road />
            <Footer />
          </>
        }
      />

      <Route
        path="/notice"
        element={
          <>
            <Navbar />
            <Notice />
            <Footer />
          </>
        }
      />

      <Route
        path="/contact"
        element={
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        }
      />

      {/* LOGIN */}
      <Route path="/login" element={ <>
            <Navbar />
          <Login />
            <Footer />
          </>} />

      {/* ADMIN DASHBOARD */}
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/trainees" element={<Trainees />} />
      <Route path="/admin/drivers" element={<Drivers />} />
      <Route path="/admin/buses" element={<Buses />} />
      <Route path="/admin/roads" element={<Roads />} />
      <Route path="/admin/schedules" element={<Schedules />} />
      <Route path="/admin/trips" element={<Trips />} />
      <Route path="/admin/notices" element={<Notices />} />

      {/* TRAINEE DASHBOARD */}
      <Route path="/trainee/dashboard" element={<TDashboard />} />
      <Route path="/trainee/profile" element={<Profile />} />
      <Route path="*" element={<h2>404 - Page Not Found</h2>} />
    </Routes>
  );
};

export default App;
