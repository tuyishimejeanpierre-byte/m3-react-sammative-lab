import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import AdminPortal from "./pages/AdminPortal";

function App(){
  return(
    <div>
      
      <BrowserRouter>
<Navbar/>
<Routes>
  <Route path="/" element={<Home/>}/>
   <Route path="/shop" element={<Shop/>}/>
    <Route path="/adminportal" element={<AdminPortal/>}/>
</Routes>
</BrowserRouter>

    </div>
  )
}

export default App