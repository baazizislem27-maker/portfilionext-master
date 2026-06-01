export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MyPortfolio</div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="./projects">Projects</a></li>
        <li><a href="./about">Skills</a></li>
        <li><a href="./contact">Contact</a></li>
      </ul>
    </nav>
  );
}