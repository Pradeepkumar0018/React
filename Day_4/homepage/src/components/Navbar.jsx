import Logo from "./logo.jsx";

const Navbar = () => {
  return (
    <>
      <nav className="bg-blue-700 text-white flex justify-between items-center px-8 py-4">
        <Logo />

        <ul className="flex gap-8 text-lg">
          <li>Home</li>
          <li>Matches</li>
          <li>Players</li>
          <li>Contact</li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;