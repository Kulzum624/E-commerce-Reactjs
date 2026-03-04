import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header-banner">
      <div className="header-container">
        {}
        <div className="header-links">
          <Link to="/login" className="header-link">
            Sign in / Guest
          </Link>
          <Link to="/register" className="header-link">
            Create an Account
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
