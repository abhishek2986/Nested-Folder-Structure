import axios from "axios";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import './App.css';
export const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const handlelogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendloginData();
  };
  const sendloginData = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3000/auth/login",
        data,
        { withCredentials: true },
      );
      console.log(response.data.token);
      setData({ email: "", password: "" });
      if (response.data.token) {
        navigate("/dashboard");                                                     
        navigate("/dashboard");                                                      
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          alert("Invalid credentials");
        }
      }
    }
  };

  const handleInputData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData({ ...data, [name]: value });
  };
  return (
    <div className="login-container">
      <br/>
      <br/>
    <br/>
    <br/>
      <h1>Login Page</h1>
        <br/>
      <form onSubmit={handlelogin}>
        <label htmlFor="email">Enter the Email : </label>
        <input
          type="email"
          name="email"
          id="email"
          onChange={handleInputData}
          value={data.email}
          required
        />

        <label htmlFor="password">Enter the Password : </label>
        <input
          type="password"
          name="password"
          id="password"
          onChange={handleInputData}
          value={data.password}
          required
        />
 
        <br />
        <button type="submit" className="login-submit">Login</button>
      </form>
      <br />
      <NavLink id="signuplink" to="/signup">
        Don't have an account? Signup here
      </NavLink>
    </div>
  );
};
