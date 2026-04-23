import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { useForm } from "react-hook-form";

export default function Login({ onLog }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [message, setMessage] = useState();
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        const result = await response.json();
        if (result?.token) {
          localStorage.setItem("token", result.token);
        }

        onLog && onLog({ username: data.username });
        navigate("/stats");
        alert("Đăng nhập thành công");
      } else {
        setMessage("Sai username hoặc mật khẩu");
        alert("Đăng nhập thất bại");
      }
    } catch (error) {
      console.error("Fetch lỗi", error);
      setMessage("Lỗi kết nối server");
    }
  };
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="">username:</label>
        <input
          type="text"
          id="username"
          {...register("username", { required: true })}
        />
        <br />
        <label htmlFor="">password:</label>
        <input
          type="password"
          id="password"
          {...register("password", { required: true })}
        />
        <br />
        <button> Đăng nhập</button>
      </form>
      {message && <p style={{ color: "red" }}>{message}</p>}
    </div>
  );
}
