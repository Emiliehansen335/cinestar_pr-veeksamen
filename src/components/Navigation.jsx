import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
// Tilføj denne import

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`navbar ${isOpen ? 'open' : ''}`}>
      <Link to="/">
        <img src="images/logo.png" alt="logo" />
      </Link>
      <div className="burger-menu" onClick={toggleMenu}>
        {isOpen ? <IoClose size={30} /> : <GiHamburgerMenu size={30} />}
      </div>
      <ul className={isOpen ? "nav-links open" : "nav-links"}>
        <li>
          <NavLink to="/">FORSIDE</NavLink>
        </li>
          <li>
          <NavLink to="./Blog">BLOG</NavLink>
        </li>
        <li>
          <NavLink to="./Faq">FAQ</NavLink>
        </li>
        <li>
          <NavLink to="./Contact">KONTAKT</NavLink>
        </li>
        <li>
          <NavLink to="./Backoffice">BACKOFFICE</NavLink>
        </li>
      </ul>
    </nav>
  );

};

export default Navigation;
