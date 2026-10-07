import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./App.css";
import {defineAbilityFor} from './ability'
export const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const [permissiondata,setPermissiondata]=useState([]);
  const [user,setUser]=useState({firstname:"",lastname:"",email:"",password:"",role:""});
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
        // { withCredentials: true },
      );
      console.log(response.data.token);
      setData({ email: "", password: "" });
      console.log(response.data.user)
      setUser(response.data.user)
      fetchPermissiondata(response.data.user)
      if (response.data.token) {
        navigate("/dashboard");
      }
    } catch (error:any) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          alert("Invalid credentials");
        }

        if (error.response?.status === 404) {
         alert("User not found");
        }
      }
    }
  };


   async function fetchPermissiondata(user:any) {
    try{
    const response= await axios.get(`http://localhost:3000/role-page-permission/${user.roleid}`)
      console.log(response.data);
      setPermissiondata(response.data);
    }catch(error){
      console.log(error);
    }
  }

  const handleInputData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData({ ...data, [name]: value });
  };

useEffect(()=>{
if(user.role!==""){
  console.log("hello")
  defineAbilityFor(user,permissiondata)
}
},[user])

  return (
    <div className="login-container">
      <br />
      <br />
      <br />
      <br />
      <h1>Login Page</h1>
      <br />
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
        <button type="submit" className="login-submit">
          Login
        </button>
      </form>
      <br />
      <NavLink id="signuplink" to="/signup">
        Don't have an account? Signup here
      </NavLink>
    </div>
  );
};
