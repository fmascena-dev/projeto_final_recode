import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Users from "./pages/Users/Users";
import Institutions from "./pages/Institutions/Institutions";
import Courses from "./pages/Courses/Courses";
import Enrollments from "./pages/Enrollments/Enrollments";
import "./App.css";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app">
          <Navbar />
          <main className="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/usuarios" element={<Users />} />
              <Route path="/instituicoes" element={<Institutions />} />
              <Route path="/cursos" element={<Courses />} />
              <Route path="/matriculas" element={<Enrollments />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
