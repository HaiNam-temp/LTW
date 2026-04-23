import { useState, useEffect } from "react";
import { BrowserRouter as Router, Link } from "react-router-dom";
export default function PostLists() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:8000/posts`, {
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });

        if (!response.ok) {
          throw new Error("Lỗi kết nối...");
        }
        const dl = await response.json();
        setData(dl);
      } catch (error) {
        console.log("Lỗi..", error.message);
      }
    };
    fetchData();
  }, []);

  if (!data) return <div>Đang tải dữ liệu...</div>;
  return (
    <div>
      <ul>
        {data.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.slug}`}> {post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
