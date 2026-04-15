import { useState } from "react";
import { useForm } from "react-hook-form";

export default function NewPost() {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:8000/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        alert("Đăng bài thành công");
        setMessage("Đăng bài thành công");
      } else {
        alert("Đăng bài thất bại");
        setMessage("Đăng bài thất bại");
      }
    } catch (error) {
      setMessage("Gửi bài thất bại");
      alert("Đăng bài thất bại");
    }
  };

  return (
    <div>
      <h2>Nhập vào bài viết</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="">Slug: </label>
        <input type="text" {...register("slug", { required: true })} />
        <br />
        {errors.slug && (
          <div style={{ color: "red" }}>Slug không được để trống</div>
        )}

        <label htmlFor="">Title: </label>
        <input type="text" {...register("title", { required: true })} />
        <br />
        {errors.title && (
          <div style={{ color: "red" }}> Title không được để trống </div>
        )}

        <label htmlFor="">Description:</label>
        <input type="text" {...register("description", { required: true })} />
        <br />
        {errors.description && (
          <div style={{ color: "red" }}> description không được để trống </div>
        )}
        <button> Đăng bài </button>
      </form>
    </div>
  );
}
