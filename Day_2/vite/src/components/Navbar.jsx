function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#1f2937",
        color: "white",
        padding: "15px",
      }}
    >
      <h2>My Website</h2>

      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "20px",
          padding: "0",
        }}
      >
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Blog</li>
        <li>Contact</li>
        <li>Settings</li>
        <li>Login</li>
      </ul>
    </nav>
  );
}

export default Navbar;