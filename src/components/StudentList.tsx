import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../App.css"; // 👈 Import CSS

interface Student {
  id: number;
  name: string;
  email: string;
}

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setStudents(response.data);
      } catch {
        setError("Không thể tải danh sách sinh viên!");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  return (
    <div className="student-container">
      <h2 className="student-title">Danh sách sinh viên</h2>

      {loading && <p className="loading">Đang tải dữ liệu...</p>}
      {error && <p className="error">{error}</p>}

      <ul className="student-list">
        {students.map((student) => (
          <li key={student.id}>
            <Link to={`/students/${student.id}`}>{student.name}</Link> - {student.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
