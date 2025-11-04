import React, { useState } from "react";
import axios from "axios";
import "../App.css"; // 👈 Thêm dòng này để import CSS

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGetWeather = async () => {
    if (!city) {
      setError("Vui lòng nhập tên thành phố!");
      return;
    }
    setError("");
    setLoading(true);
    setWeather(null);

    try {
      const response = await axios.get(`https://wttr.in/${city}?format=j1`);
      setWeather(response.data);
    } catch {
      setError("Không tìm thấy thành phố. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <h2 className="weather-title">Thời tiết</h2>

      <div className="weather-input">
        <input
          type="text"
          placeholder="Nhập tên thành phố..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={handleGetWeather}>Xem</button>
      </div>

      {loading && <p className="loading">Đang tải dữ liệu...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-result">
          <p>
            🌡️ <strong>Nhiệt độ:</strong> {weather.current_condition[0].temp_C}°C
          </p>
          <p>
            ☁️ <strong>Thời tiết:</strong>{" "}
            {weather.current_condition[0].weatherDesc[0].value}
          </p>
          <p>
            💨 <strong>Tốc độ gió:</strong>{" "}
            {weather.current_condition[0].windspeedKmph} km/h
          </p>
          <p>
            💧 <strong>Độ ẩm:</strong>{" "}
            {weather.current_condition[0].humidity}%
          </p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
