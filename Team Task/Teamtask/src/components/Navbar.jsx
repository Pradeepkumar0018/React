import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-300 border-b-2 border-yellow-300 pb-1"
      : "hover:text-yellow-300 transition";

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-900 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        <h1 className="text-3xl font-bold tracking-wide">📰 News Portal</h1>

        <ul className="flex gap-8 text-lg font-medium">
          <li><NavLink to="/" className={linkClass}>Home</NavLink></li>
          <li><NavLink to="/news" className={linkClass}>News</NavLink></li>
          <li><NavLink to="/reviews" className={linkClass}>Reviews</NavLink></li>
          <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;