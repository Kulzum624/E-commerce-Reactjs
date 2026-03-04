import { BsCart3, BsMoonFill, BsSunFill } from 'react-icons/bs';
import { FaBarsStaggered } from 'react-icons/fa6';
import { NavLink } from 'react-router-dom';
import NavLinks from './NavLinks';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const themes = {
  winter: 'winter',
  dracula: 'dracula',
};

const getThemeFromLocalStorage = () => {
  return localStorage.getItem('theme') || themes.winter;
};

const Navbar = () => {
  const [theme, setTheme] = useState(getThemeFromLocalStorage());
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleTheme = () => {
    const { winter, dracula } = themes;
    const newTheme = theme === winter ? dracula : winter;
    setTheme(newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);

  return (
    <nav className="bg-base-200">
      <div className="navbar align-element">
        <div className="navbar-start">
          {}
          <NavLink to="/" className="main-logo">
            C
          </NavLink>
          {}
          <div className="dropdown">
            <button 
              className="nav-toggle"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <FaBarsStaggered className="h-6 w-6" />
            </button>
            {isDropdownOpen && (
              <ul className="menu dropdown-content">
                <NavLinks />
              </ul>
            )}
          </div>
        </div>
        
        <div className="navbar-center nav-center">
          <ul className="menu menu-horizontal">
            <NavLinks />
          </ul>
        </div>
        
        <div className="navbar-end">
          {}
          <label className="theme-toggle">
            <input type="checkbox" onChange={handleTheme} checked={theme === 'dracula'} />
            {theme === 'winter' ? (
              <BsMoonFill className="theme-toggle-icon" />
            ) : (
              <BsSunFill className="theme-toggle-icon" />
            )}
          </label>
          {}
          <NavLink to="/cart" className="cart-link">
            <div className="indicator">
              <BsCart3 className="h-6 w-6" />
              <span className="cart-badge">{numItemsInCart}</span>
            </div>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
