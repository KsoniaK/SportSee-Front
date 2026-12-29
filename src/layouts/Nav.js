import { NavLink, Link } from "react-router-dom";
import "../styles/nav.css";
import logo from "../assets/logo-3.png";
import icon1 from "../assets/icon.png";
import icon2 from "../assets/icon-2.png";
import icon3 from "../assets/icon-3.png";
import icon4 from "../assets/icon-4.png";

function Nav() {
  return (
    <>
      {/* Nav horizontale */}
      <nav className="navX">
        <div className="logo-container">
          <Link to="/"><img className="logo_img" src={logo} alt="logo" /></Link>
        </div>
        <section className="navLinks-section">
          <NavLink to="/">Accueil</NavLink>
          <NavLink to={"/"}>Profil</NavLink>
          <NavLink to="/404">Réglages</NavLink>
        </section>
        {/* <NavLink to="/404">Communauté</NavLink> */}
      </nav>
      {/* Nav verticale */}
      <nav className="navY">
        <section className="section-nav">
          <Link to="/"><img className="nav-icon" src={icon1} alt="icon"/></Link>
          <Link to="/"><img className="nav-icon" src={icon2} alt="icon"/></Link>
          <Link to="/"><img className="nav-icon" src={icon3} alt="icon"/></Link>
          <Link to="/"><img className="nav-icon" src={icon4} alt="icon"/></Link>
        </section>
        <div className="copyright">
          <p>Copyright, SportSee 2020</p>
        </div>
      </nav>
    </>
  );
}
export default Nav;
