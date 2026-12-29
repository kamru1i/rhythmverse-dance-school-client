import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { TiArrowBackOutline } from "react-icons/ti";
import {
  FaBook,
  FaBookMedical,
  FaChartBar,
  FaDollarSign,
  FaHeart,
  FaMoon,
  FaSun,
  FaUsers,
} from "react-icons/fa";
import { AuthContext } from "../../provider/AuthProvider";
import useAdmin from "../../hooks/useAdmin";
import useInstructor from "../../hooks/useInstructor";
import avatarImg from "../../assets/avatar-login.webp";

const Sidebar = () => {
  const { user, dark, setDark } = useContext(AuthContext);
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();

  const roleLabel = isAdmin ? "Admin" : isInstructor ? "Instructor" : "Student";

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold flex items-center gap-3 py-2.5 px-4 rounded-xl transition ${
      isActive
        ? "bg-primary text-primary-content shadow-sm"
        : "hover:bg-base-200"
    }`;

  return (
    <div className="drawer-side z-40">
      <label
        htmlFor="dashboard-drawer"
        aria-label="Close sidebar"
        className="drawer-overlay"
      />
      <aside className="w-72 min-h-full bg-base-100 border-r border-base-300 p-6 flex flex-col justify-between">
        <div>
          <Link to="/" className="flex flex-col leading-none mb-6">
            <span className="font-display font-extrabold text-2xl text-primary">
              RhythmVerse
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] opacity-60 mt-1">
              Studio Portal
            </span>
          </Link>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-base-200/80 mb-6">
            <img
              referrerPolicy="no-referrer"
              src={user?.photoURL || avatarImg}
              alt={user?.displayName || "User"}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-primary/30"
            />
            <div className="min-w-0">
              <p className="font-bold text-sm truncate">
                {user?.displayName || "Dancer"}
              </p>
              <span className="badge badge-secondary badge-xs font-semibold">
                {roleLabel}
              </span>
            </div>
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-50 mb-3 px-2">
            {roleLabel} Workspace
          </p>

          <nav className="flex flex-col gap-1.5">
            {isAdmin ? (
              <>
                <NavLink to="/dashboard/adminOverview" className={linkClass}>
                  <FaChartBar /> Analytics Overview
                </NavLink>
                <NavLink to="/dashboard/manageClasses" className={linkClass}>
                  <FaBook /> Manage Classes
                </NavLink>
                <NavLink to="/dashboard/manageUsers" className={linkClass}>
                  <FaUsers /> Manage Users
                </NavLink>
              </>
            ) : isInstructor ? (
              <>
                <NavLink
                  to="/dashboard/instructorOverview"
                  className={linkClass}
                >
                  <FaChartBar /> Analytics Overview
                </NavLink>
                <NavLink to="/dashboard/addClass" className={linkClass}>
                  <FaBookMedical /> Add a Class
                </NavLink>
                <NavLink to="/dashboard/myClasses" className={linkClass}>
                  <FaBook /> My Classes
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/dashboard/mySelectedClass" className={linkClass}>
                  <FaBook /> Selected Classes
                </NavLink>
                <NavLink to="/dashboard/myEnrolledClass" className={linkClass}>
                  <FaBookMedical /> Enrolled Classes
                </NavLink>
                <NavLink to="/dashboard/wishlist" className={linkClass}>
                  <FaHeart /> Saved Wishlist
                </NavLink>
                <NavLink to="/dashboard/paymentHistory" className={linkClass}>
                  <FaDollarSign /> Payment History
                </NavLink>
              </>
            )}
          </nav>
        </div>

        <div className="space-y-3 pt-8 border-t border-base-300 mt-8">
          <button
            type="button"
            onClick={() => setDark((prev) => !prev)}
            className="btn btn-ghost btn-sm w-full justify-start gap-2"
          >
            {dark ? (
              <>
                <FaSun className="text-amber-400" /> Light Mode
              </>
            ) : (
              <>
                <FaMoon /> Dark Mode
              </>
            )}
          </button>
          <Link
            to="/"
            className="btn btn-outline btn-sm w-full justify-center gap-2 rounded-xl"
          >
            <TiArrowBackOutline />
            Back to Studio Home
          </Link>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
