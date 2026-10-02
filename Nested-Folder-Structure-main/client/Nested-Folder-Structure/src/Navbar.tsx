import { Link } from "react-router-dom";

import './App.css'
export const Navbar=()=>{
return (
    <>
    <div className="navbarcontainer">
    <section id="navbar" className="navbar">

<Link
  to="/"

>
FolderPage</Link>

<Link
  to="/user"

>
UserPage</Link>

<Link
  to="/roles"

>
RolePage</Link>
    </section>
    </div>
    </>
)
}
