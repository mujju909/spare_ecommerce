import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/user/login",
        input
      );

      if (res.data.success) {
        // JWT Token
        localStorage.setItem("token", res.data.token);

        // User Details
        localStorage.setItem("userId", res.data.user.id);
        localStorage.setItem("email", res.data.user.email);
        localStorage.setItem("fullname", res.data.user.fullname);
        localStorage.setItem("role", res.data.user.role);

        alert("Login Successful ✅");

        navigate("/");
        window.location.reload();
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Login Failed ❌"
      );
    }

  };

  return (
    <div className="flex min-h-screen bg-gray-300 items-center justify-center">

      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded-lg shadow-lg w-96"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={input.email}
          onChange={changeEventHandler}
          className="border p-3 w-full mb-4 rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={input.password}
          onChange={changeEventHandler}
          className="border p-3 w-full mb-4 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white w-full p-3 rounded"
        >
          Login
        </button>
      </form>

    </div>

  );
};

export default Login;