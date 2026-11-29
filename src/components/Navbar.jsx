import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate =useNavigate();
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div className="container">
    <img src="src/assets/logo.png" alt="" width={30} height={30} className="text-center" />
    <Link className="navbar-brand text-light" to="/">NIYD Transport Management System</Link>
    <button className=" navbar-toggler bg-transparent border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon "></span> 
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-4 fw-medium ">
        <li className="nav-item">
          <Link className="nav-link text-light " aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to="about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light"  to="transportation">Transportation</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to="road">Routes</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to={"notice"}>Notice</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to="contact">Contact</Link>
        </li>
       
      </ul>
        <button className="btn  lbtn text-light" onClick={()=>{navigate("/login")}}  type="submit">Login</button>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar;
