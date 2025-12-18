import { useState } from "react";

function Header({onLogout }) {

  const [showProfile, setShowProfile] = useState(false);

  const showMenuProfile = () => {
    setShowProfile(!showProfile);
  };

  return (
    <>
      <div
        className="topbar"
        id="topbar"
        style={{ transition: "top 0.3s ease-in-out" }}
      >
        <nav className="navbar-custom">
          <ul className="list-unstyled topbar-nav mb-0">
            <li>
              <button className="button-menu-mobile nav-link waves-effect waves-light">
                <i className="mdi mdi-menu nav-icon"></i>
              </button>
            </li>
          </ul>

          <div className="topbar-left">
            <a href="index.html" className="logo">
              <span>
                <img src="" alt="logo-large" className="logo-lg" />
              </span>
            </a>
          </div>

          <ul className="list-unstyled topbar-nav float-right mb-0">
            <li className="dropdown"></li>

            <li className="dropdown">
              <a
                className="nav-link dropdown-toggle waves-effect waves-light nav-user"
                data-toggle="dropdown"
                href="#"
                role="button"
                aria-haspopup="false"
                aria-expanded="false"
                onClick={(e) => {
                  e.preventDefault();
                  showMenuProfile();
                }}
              >
                <img
                  src=""
                  alt="profile-user"
                  className="rounded-circle"
                  style={{ objectFit: "cover" }}
                />
                <span className="ml-1 nav-user-name hidden-sm">
                  <i className="mdi mdi-chevron-down"></i>
                </span>
              </a>

              <div
                className= {`dropdown-menu dropdown-menu-right  ${showProfile ? "show" : ""}`}
                style={{ minWidth: "225px" }}
              >
                <a className="dropdown-item pointer" href="" download>
                  <i className="fa-solid fa-download text-muted mr-2"></i>
                  Download Manual Book
                </a>

                <div className="dropdown-divider"></div>
                <a className="dropdown-item"  href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onLogout();
                }}>
                  Logout
                </a>
              </div>
            </li>
          </ul>
        </nav>
      </div>
      <div className="page-wrapper-img"></div>
    </>
  );
}

export default Header;
