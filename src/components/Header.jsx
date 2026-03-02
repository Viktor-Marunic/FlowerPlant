import "./Header.css";
import { Link } from "react-router-dom";
import jasmine from "../assets/jasmine.png";

function Header() {
  return (
    <header className="header">
      <nav>
        <ul>
          <img className="jasmine" src={jasmine} alt="Jasmine flower" />
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/myplants">My Plants</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
