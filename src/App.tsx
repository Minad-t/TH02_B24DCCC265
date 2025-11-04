import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./components/WeatherApp";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";
import "./App.css";

const App: React.FC = () => {
  return (
    <Router>
      <div className="app-container">
        {/* Thanh menu điều hướng */}
        <nav className="navbar">
          <Link to="/" className="nav-link">Thời tiết</Link> |{" "}
          <Link to="/students" className="nav-link">Sinh viên</Link> |{" "}
          <Link to="/news" className="nav-link">Tin tức</Link>
        </nav>

        <hr />

        {/* Các route */}
        <Routes>
          <Route path="/" element={<WeatherApp />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
