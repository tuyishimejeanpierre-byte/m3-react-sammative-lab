import { Link } from "react-router-dom";

function Navbar(){
    return(
       
         <nav>
            <h2>Brew Haven</h2>

        <div>
            <Link to="/">Home</Link>
             <Link to="/shop">Shop</Link>
            <Link to="/adminportal">AdminPortal</Link>
         </div>
        </nav>
        
    )
}
export default Navbar