import { BrowserRouter as Router, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Comment from "../../component/Comment";
export default function Post() {
  const { slug } = useParams();
   const [comment, setComment] = useState("");
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `http://localhost:8000/posts/${slug}`,
          {
            headers: {
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );
        if (!response.ok) {
          throw new Error("Lỗi kết nối");
        }
        const dl = await response.json();
        setData(dl);
      } catch (error) {
        console.log("Lỗi tải dữ liệu ....");
      }
    };
    fetchData();
  }, [slug]);

  const handleSubmitComment = async (commentText) =>{
    try {
      const token = localStorage.getItem("token");
      alert("Gửi bình luận:", commentText);
      const response = await fetch(`http://localhost:8000/api/comments/${slug}`,{
        method : "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ cmt: commentText }),
      }); 
      if(response.ok){
        alert("Thêm bình luận thành công");
        console.log("Thêm bình luận thành công");
      }
      else{ 
        alert("Thêm bình luận thất bại");
      }
    } catch (error) {
      console.error("Lỗi khi thêm bình luận:", error);
    }

  }

  if (!data) return <p>Loading....</p>;
  return (
    <div>
      <p>{data.title}</p>
      <p>{data.description}</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          handleSubmitComment(comment);
        }}>
        <Comment comment={comment} setComment={setComment} />
        <button type="submit"> Bình luận</button>
      </form>
    </div>
  );
}
