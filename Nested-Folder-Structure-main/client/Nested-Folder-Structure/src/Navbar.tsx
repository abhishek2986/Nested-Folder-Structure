import { NavLink } from "react-router-dom";

import "./App.css";
import { Can } from "@casl/react";
export const Navbar = () => {
  return (
    <>
      <div className="navbarcontainer">
        <section id="navbar" className="navbar">
          <Can I="Read" a="Folder">
            <NavLink
              className={({ isActive }) => (isActive ? "active" : "noactive")}
              to="/"
            >
              FolderPage
            </NavLink>
          </Can>

          <Can I="Read" a="User">
            <NavLink
              className={({ isActive }) => (isActive ? "active" : "noactive")}
              to="/user"
            >
              UserPage
            </NavLink>
          </Can>

          <Can I="Read" a="Role">
            <NavLink
              className={({ isActive }) => (isActive ? "active" : "noactive")}
              to="/roles"
            >
              RolePagePermission
            </NavLink>
          </Can>
        </section>
      </div>
    </>
  );
};
