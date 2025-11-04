import React, { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
  image_url: string;
  news_site: string;
  published_at: string;
}

const NewsApp: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get(
          "https://api.spaceflightnewsapi.net/v4/articles?limit=10"
        );
        setArticles(response.data.results);
      } catch (err) {
        setError("Không thể tải dữ liệu tin tức.");
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  if (loading) return <p className="loading">Đang tải tin tức...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="news-container">
      <h2 className="news-title">Tin tức</h2>
      {articles.map((article) => (
        <div key={article.id} className="news-item">
          <img
            src={article.image_url}
            alt={article.title}
            className="news-image"
          />
          <div className="news-content">
            <h3 className="news-heading">{article.title}</h3>
            <p className="news-summary">
              {article.summary.length > 200
                ? article.summary.slice(0, 200) + "..."
                : article.summary}
            </p>
            <p className="news-link">
              Đọc thêm tại{" "}
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                {article.news_site}
              </a>
            </p>
            <p className="news-date">
              Ngày đăng: {new Date(article.published_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsApp;
