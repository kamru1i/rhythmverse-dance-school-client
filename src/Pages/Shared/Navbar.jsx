import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { GrMenu } from "react-icons/gr";
import { FaHeart, FaMoon, FaSun, FaSignOutAlt, FaColumns } from "react-icons/fa";
import Container from "../../components/Container/Container";
import avatarImg from "../../assets/avatar-login.webp";
import { AuthContext } from "../../provider/AuthProvider";
import useAdmin from "../../hooks/useAdmin";
import useInstructor from "../../hooks/useInstructor";
import useWishlist from "../../hooks/useWishlist";

const Navbar = () => {
  const { user, logOut, setDark, dark } = useContext(AuthContext);
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();
  const { wishlistCount } = useWishlist();

  const handleLogout = () => {
    logOut().catch(() => {});
  };

  const roleLabel = isAdmin ? "Admin" : isInstructor ? "Instructor" : "Student";
  const dashboardPath = isAdmin
    ? "/dashboard/adminOverview"
    : isInstructor
    ? "/dashboard/instructorOverview"
    : "/dashboard/mySelectedClass";

  const linkClass = ({ isActive }) =>
    `font-semibold transition-colors px-3 py-2 rounded-full ${
      isActive
        ? "bg-primary/10 text-primary"
        : "hover:text-primary"
    }`;

  const navLinks = (
    <>
      <li>
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/classes" className={linkClass}>
          Classes
        </NavLink>
      </li>
      <li>
        <NavLink to="/instructors" className={linkClass}>
          Instructors
        </NavLink>
      </li>
      <li>
        <NavLink to="/schedule" className={linkClass}>
          Schedule
        </NavLink>
      </li>
      {user && (
        <li>
          <NavLink to={dashboardPath} className={linkClass}>
            Dashboard
          </NavLink>
        </li>
      )}
    </>
  );

  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-base-100/95 backdrop-blur-md border-b border-base-300/70 text-base-content z-50 flex items-center">
      <Container className="w-full">
        <div className="navbar px-0 min-h-0 h-16 py-0">
          <div className="navbar-start gap-2">
            <div className="dropdown z-50">
              <button
                type="button"
                tabIndex={0}
                aria-label="Open navigation menu"
                className="btn btn-ghost btn-square lg:hidden"
              >
                <GrMenu size={24} />
              </button>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-3 shadow-xl border border-base-300 bg-base-100 rounded-2xl w-60 gap-1"
              >
                {navLinks}
              </ul>
            </div>
            <Link
              title="RhythmVerse Dance School"
              to="/"
              className="flex flex-col leading-none group"
            >
              <span className="font-display font-extrabold text-xl lg:text-2xl tracking-tight group-hover:text-primary transition-colors">
                RhythmVerse
              </span>
              <span className="text-[10px] opacity-65 font-bold uppercase tracking-[0.26em] mt-0.5">
                Dance School
              </span>
            </Link>
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="flex items-center gap-1 text-sm uppercase tracking-wider">
              {navLinks}
            </ul>
          </div>

          <div className="navbar-end gap-2 lg:gap-3">
            {user && !isAdmin && !isInstructor && (
              <Link
                to="/dashboard/wishlist"
                aria-label="Saved classes wishlist"
                className="btn btn-ghost btn-circle relative"
              >
                <FaHeart className="text-primary" size={18} />
                {wishlistCount > 0 && (
                  <span className="badge badge-primary badge-xs absolute top-1.5 right-1.5 text-[10px]">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
              className="btn btn-ghost btn-circle"
            >
              {dark ? (
                <FaSun size={18} className="text-amber-400" />
              ) : (
                <FaMoon size={17} />
              )}
            </button>

            {user ? (
              <div className="dropdown dropdown-end">
                <button
                  type="button"
                  tabIndex={0}
                  aria-label="User account menu"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full ring-2 ring-primary/40">
                    <img
                      referrerPolicy="no-referrer"
                      src={user?.photoURL || avatarImg}
                      alt={user?.displayName || "User avatar"}
                    />
                  </div>
                </button>
                <ul
                  tabIndex={0}
                  className="dropdown-content mt-3 z-50 p-3 shadow-xl bg-base-100 border border-base-300 rounded-2xl w-64 space-y-2"
                >
                  <li className="px-2 pb-2 border-b border-base-300">
                    <p className="font-bold truncate">
                      {user?.displayName || "Dancer"}
                    </p>
                    <p className="text-xs opacity-65 truncate">{user?.email}</p>
                    <span className="badge badge-secondary badge-sm mt-2 font-semibold">
                      {roleLabel}
                    </span>
                  </li>
                  <li>
                    <Link
                      to={dashboardPath}
                      className="btn btn-ghost btn-sm justify-start w-full gap-2"
                    >
                      <FaColumns /> Dashboard
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="btn btn-ghost btn-sm text-error justify-start w-full gap-2"
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link
                to="/login"
                className="btn btn-primary btn-sm lg:btn-md rounded-full px-5 font-semibold"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
