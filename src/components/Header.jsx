import { NavLink } from "react-router";

function Header() {
  return (
    <header>
      <div>Home</div>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/user">Users</NavLink>
      </nav>
    </header>
  );
}

export default Header;
