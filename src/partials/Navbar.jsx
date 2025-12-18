import { NavLink } from "react-router-dom";



function Navbar() {
  return (
    <>
      <div className="left-sidenav">
        <ul className="metismenu left-sidenav-menu mt-0" id="side-nav">
          <div className="dropdown-nick mb-2">
            <div className="profileimage mb-2">
              <img src="" className="" />
            </div>
            <p> Sofyan HAdi</p>
            <p>DTI</p>
            <a className="role-toggle" id="show-role">
              <p>
                Role <i className="mdi mdi-chevron-down"></i>
              </p>
            </a>
          </div>
          <div className="dropdown-role un-show" id="dataRole">
            <div className="data-role"></div>
          </div>
          <li className="menu-title">Menu Utama</li>

          <li>
            <NavLink
              to={"/"}
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "active-menu pointer menu-clear"
                  : "pointer menu-clear"
              }
            >
              <i className="mdi mdi-monitor-dashboard"></i>Dashboards
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/Exe"}
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "active-menu pointer menu-clear"
                  : "pointer menu-clear"
              }
            >
              <i className="mdi mdi-monitor-dashboard"></i>Exercise
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"/Employee"}
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "active-menu pointer menu-clear"
                  : "pointer menu-clear"
              }
            >
              <i className="mdi dripicons-user-id pointer"></i>Employee
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"/userManagement"}
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "active-menu pointer menu-clear"
                  : "pointer menu-clear"
              }
            >
              <i className="mdi mdi-account-multiple pointer"></i>User
              Management
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"/listInventaris"}
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "active-menu pointer menu-clear"
                  : "pointer menu-clear"
              }
            >
              <i className="mdi mdi-archive pointer"></i>List Invetaris
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"/loanCart"}
              id="loanCart"
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "active-menu pointer menu-clear"
                  : "pointer menu-clear"
              }
            >
              <i className="mdi mdi-cart pointer"></i>Loan Cart
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"/loanProcess"}
              id="LoanProcess"
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "active-menu pointer menu-clear"
                  : "pointer menu-clear"
              }
            >
              <i className="mdi  mdi-swap-horizontal-bold pointer"></i>Loan
              Process
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
