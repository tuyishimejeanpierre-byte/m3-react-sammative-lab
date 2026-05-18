import { NavLink } from "react-router-dom";
import "../styles/Navbar.css"

function Navbar(){
    return(
       
         <nav>
            <div className="logo">
            <h2>Brew Haven</h2>
            </div>

        <div className="nav-links">
            <NavLink to="/">Home</NavLink>
             <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/adminportal">AdminPortal</NavLink>
         </div>
        </nav>
        
    )
}
export default Navbar