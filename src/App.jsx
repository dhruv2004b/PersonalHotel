import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Rooms from "./pages/Rooms";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />

        {/* About Page */}
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />

        {/* Gallery Page */}
        <Route path="/gallery" element={<MainLayout><Gallery /></MainLayout>} />

        {/* Rooms Page */}
        <Route path="/rooms" element={<MainLayout><Rooms /></MainLayout>} />

        {/* Booking Page */}
        <Route path="/booking" element={<MainLayout><Booking /></MainLayout>} />

        {/* Contact Page */}
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
      </Routes>
    </Router>
  );
};

export default App;
