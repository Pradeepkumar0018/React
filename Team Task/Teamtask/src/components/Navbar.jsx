import { Link } from "react-router-dom";
import { FaHome, FaNewspaper, FaStar, FaEnvelope } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-blue-700 text-white flex justify-between items-center px-10 py-4">
      <h1 className="text-2xl font-bold">News Portal</h1>

      <ul className="flex gap-8 text-lg">
        <li>
          <Link to="/" className="flex items-center gap-2 hover:text-yellow-300">
            <FaHome /> Home
          </Link>
        </li>

        <li>
          <Link to="/news" className="flex items-center gap-2 hover:text-yellow-300">
            <FaNewspaper /> News
          </Link>
        </li>

        <li>
          <Link to="/reviews" className="flex items-center gap-2 hover:text-yellow-300">
            <FaStar /> Reviews
          </Link>
        </li>

        <li>
          <Link to="/contact" className="flex items-center gap-2 hover:text-yellow-300">
            <FaEnvelope /> Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;