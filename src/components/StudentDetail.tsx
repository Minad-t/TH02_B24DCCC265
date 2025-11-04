import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "../App.css"; // 👈 Import CSS

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
}

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setStudent(response.data);
      } catch {
        setError("Không thể tải thông tin sinh viên!");
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  if (loading) return <p className="loading">Đang tải dữ liệu...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!student) return null;

  return (
    <div className="student-container">
      <h2 className="student-title">{student.name}</h2>
      <p>
        <strong>Email:</strong> {student.email}
      </p>
      <p>
        <strong>SĐT:</strong> {student.phone}
      </p>
      <p>
        <strong>Website:</strong> {student.website}
      </p>
      <p>
        <strong>Công ty:</strong> {student.company.name}
      </p>
      <p>
        <strong>Thành phố:</strong> {student.address.city}
      </p>

      <Link to="/" className="back-link">
        ← Quay lại danh sách
      </Link>
    </div>
  );
};

export default StudentDetail;
