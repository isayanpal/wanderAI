import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-wa-hairline py-10">
    <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
      <Link to="/" className="font-serif text-xl font-semibold tracking-tight">
        Wander<span className="italic text-wa-accent">AI</span>
      </Link>
      <nav className="flex items-center gap-7 text-sm text-wa-muted">
        <Link to="/create-trip" className="transition-colors duration-200 hover:text-wa-ink">
          Create Trip
        </Link>
        <Link to="/my-trips" className="transition-colors duration-200 hover:text-wa-ink">
          My Trips
        </Link>
      </nav>
      <p className="text-xs text-wa-muted-2">
        &copy; {new Date().getFullYear()} WanderAI. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
