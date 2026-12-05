
import { ShieldCheck, Menu } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <ShieldCheck size={30} />
        <span>TRUSTGUARD</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/detect">Detect</Link>
        <a href="/#verify">Verify</a>
        <a href="/#protect">Protect</a>
        <a href="/#learn">Learn</a>
      </div>

      <Link to="/detect" className="nav-button">
        Scan Now
      </Link>

      <button className="mobile-menu" aria-label="Open menu">
        <Menu />
      </button>
    </nav>
  );
}

export default Navbar;
