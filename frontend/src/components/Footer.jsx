
import { ShieldCheck } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2><ShieldCheck /> TRUSTGUARD</h2>
          <p>Your digital safety companion.</p>
        </div>

        <div>
          <h3>Explore</h3>
          <a href="#detect">Detect</a>
          <a href="#verify">Verify</a>
          <a href="#protect">Protect</a>
          <a href="#learn">Learn</a>
        </div>

        <div>
          <h3>Resources</h3>
          <a href="#about">About Us</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#privacy">Privacy</a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 TrustGuard. Built for a safer digital world.
      </div>
    </footer>
  );
}

export default Footer;
