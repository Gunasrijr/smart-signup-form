import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Better validation
  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) return "Invalid email";

    if (form.password.length < 6)
      return "Password must be at least 6 characters";

    if (!/[A-Z]/.test(form.password))
      return "Password must contain uppercase letter";

    if (!/\d/.test(form.password))
      return "Password must contain a number";

    if (!/[@$!%*?&]/.test(form.password))
      return "Password must contain special character";

    if (form.password !== form.confirmPassword)
      return "Passwords do not match";

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validate();
    if (error) return setMsg(error);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          email: form.email,
          password: form.password
        }
      );

      setMsg(res.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Smart Signup Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        /><br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        /><br /><br />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
        /><br /><br />

        <button type="submit">Signup</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}

const styles = {
  container: {
    width: "300px",
    margin: "100px auto",
    textAlign: "center",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px"
  }
};

export default Signup;