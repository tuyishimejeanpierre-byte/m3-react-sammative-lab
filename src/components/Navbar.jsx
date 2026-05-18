import { Link } from "react-router-dom";
import "../styles/Navbar.css"

function Navbar(){
    return(
       
         <nav>
            <h2>Brew Haven</h2>

        <div className="nav-links">
            <Link to="/">Home</Link>
             <Link to="/shop">Shop</Link>
            <Link to="/adminportal">AdminPortal</Link>
         </div>
        </nav>
        
    )
}
export default Navbar