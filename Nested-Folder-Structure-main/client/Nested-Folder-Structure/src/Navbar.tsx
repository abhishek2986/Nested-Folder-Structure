import { NavLink } from "react-router-dom";

import "./App.css";
export const Navbar = () => {
  return (
    <>
      <div className="navbarcontainer">
        <section id="navbar" className="navbar">
          <NavLink
            className={({ isActive }) => (isActive ? "active" : "noactive")}
            to="/"
          >
            FolderPage
          </NavLink>

          <NavLink
            className={({ isActive }) => (isActive ? "active" : "noactive")}
            to="/user"
          >
            UserPage
          </NavLink>

          <NavLink
            className={({ isActive }) => (isActive ? "active" : "noactive")}
            to="/roles"
          >
            RolePagePermission
          </NavLink>
        </section>
      </div>
    </>
  );
};
