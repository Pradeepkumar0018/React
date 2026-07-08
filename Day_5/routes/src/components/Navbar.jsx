import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="bg-yellow-400 flex justify-between items-center px-10 py-4">
        <h1 className="font-bold text-xl">Logo</h1>

        <div className="flex gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/communication">Communication</NavLink>
          <NavLink to="/project">Project</NavLink>
        </div>
      </nav>
    </>
  );
};

export default Navbar;