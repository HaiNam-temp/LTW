import { useState, useEffect } from "react";
import { BrowserRouter as Router, Link } from "react-router-dom";
export default function Users() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/users`);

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
        {data.map((user) => (
          <li key={user._id}>
            <Link to={`/users/${user.username}`}> {user.username}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
