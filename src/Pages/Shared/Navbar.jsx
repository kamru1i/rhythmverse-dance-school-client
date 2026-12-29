import { useContext } from "react";
import { Link } from "react-router-dom";
import { GrMenu } from "react-icons/gr";
import Container from "../../components/Container/Container";
import avatarImg from "../../assets/avatar-login.png";
import { AuthContext } from "../../provider/AuthProvider";
import useAdmin from "../../hooks/useAdmin";
import useInstructor from "../../hooks/useInstructor";

const Navbar = () => {
  const { user, logOut, setDark, dark } = useContext(AuthContext);
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();

  const handleLogout = () => {
    logOut().catch(() => {});
  };

  const dashboardPath = isAdmin
    ? "/dashboard/manageClasses"
    : isInstructor
    ? "/dashboard/myClasses"
    : "/dashboard/mySelectedClass";

  const navMenu = (
    <>
      <li title="Home">
        <Link to="/">Home</Link>
      </li>
      <li title="Instructors">
        <Link to="/instructors">Instructors</Link>
      </li>
      <li title="Classes">
        <Link to="/classes">Classes</Link>
      </li>
      {user && (
        <li title="Dashboard">
          <Link to={dashboardPath}>Dashboard</Link>
        </li>
      )}

      <li className="mt-2 lg:hidden">
        {user ? (
          <div className="flex flex-row-reverse gap-3 items-center justify-end p-0">
            <img
              referrerPolicy="no-referrer"
              title={user?.displayName || "User"}
              className="w-10 h-10 p-1 rounded-full bg-[#DDDCDC] object-cover"
              src={user?.photoURL || avatarImg}
              alt={user?.displayName || "User avatar"}
            />
            <button
              type="button"
              onClick={handleLogout}
              className="bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] cursor-pointer px-3 py-2 text-base font-medium rounded"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex flex-row-reverse gap-3 items-center justify-end p-0">
            <img
              title="Profile Photo"
              className="w-10 h-10 p-1 rounded-full bg-[#DDDCDC] object-cover"
              src={avatarImg}
              alt="Default user avatar"
            />
            <Link
              title="Login"
              to="/login"
              className="bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] cursor-pointer px-3 py-2 text-base font-medium rounded"
            >
              Login
            </Link>
          </div>
        )}
      </li>
    </>
  );

  return (
    <header className="fixed top-0 left-0 w-full bg-base-100 text-base-content z-50 shadow-sm pb-2">
      <Container>
        <div className="flex justify-end px-2 lg:px-4">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs lg:text-sm font-semibold">
            <span>Use {dark ? "Light" : "Dark"} Theme</span>
            <input
              onChange={() => setDark((prev) => !prev)}
              checked={dark}
              type="checkbox"
              className="toggle toggle-sm"
            />
          </label>
        </div>

        <div className="navbar px-0">
          <div className="navbar-start">
            <div className="dropdown z-50">
              <button
                type="button"
                tabIndex={0}
                aria-label="Open navigation menu"
                className="btn btn-ghost lg:hidden"
              >
                <GrMenu size={28} />
              </button>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-3 shadow bg-base-100 rounded-box w-56 text-lg uppercase font-medium"
              >
                {navMenu}
              </ul>
            </div>
            <Link
              title="RhythmVerse Dance School"
              to="/"
              className="cursor-pointer font-extrabold text-xl lg:text-3xl flex flex-col leading-tight"
            >
              RhythmVerse
              <span className="text-xs lg:text-base opacity-60 font-semibold tracking-[0.22em] lg:tracking-[0.34em]">
                Dance School
              </span>
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 text-lg uppercase font-medium">
              {navMenu}
            </ul>
          </div>
          <div className="navbar-end hidden lg:flex">
            {user ? (
              <>
                <img
                  referrerPolicy="no-referrer"
                  title={user?.displayName || "User"}
                  className="w-12 h-12 p-0.5 rounded-full mr-3 bg-[#DDDCDC] object-cover"
                  src={user?.photoURL || avatarImg}
                  alt={user?.displayName || "User avatar"}
                />
                <button
                  type="button"
                  title="Logout"
                  onClick={handleLogout}
                  className="bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] cursor-pointer px-5 py-2.5 text-lg font-medium transition transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:transform-none rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <img
                  title="Profile Photo"
                  className="w-12 h-12 p-0.5 rounded-full mr-3 bg-[#DDDCDC] object-cover"
                  src={avatarImg}
                  alt="Default user avatar"
                />
                <Link
                  title="Login"
                  to="/login"
                  className="bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] cursor-pointer px-5 py-2.5 text-lg font-medium transition transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:transform-none rounded"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
