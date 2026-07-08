import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import MyCourses from "./pages/MyCourses";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/register" element={<Register />} />

        <Route path="/my-courses" element={<MyCourses />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
