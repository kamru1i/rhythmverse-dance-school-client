import { Link, NavLink } from "react-router-dom";
import { TiArrowBackOutline } from "react-icons/ti";
import { FaBook, FaBookMedical, FaDollarSign, FaUsers } from "react-icons/fa";
import useAdmin from "../../hooks/useAdmin";
import useInstructor from "../../hooks/useInstructor";

const Sidebar = () => {
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();

  const linkClass = ({ isActive }) =>
    `text-lg font-semibold flex items-center gap-2 py-2 px-3 rounded transition hover:bg-black/10 ${
      isActive ? "bg-black/10 underline" : ""
    }`;

  return (
    <div className="drawer-side z-40">
      <label
        htmlFor="dashboard-drawer"
        aria-label="Close sidebar"
        className="drawer-overlay"
      />
      <aside className="menu w-64 lg:w-72 min-h-full bg-[#FDD8D6] text-gray-900 p-6 flex flex-col justify-between">
        <div>
          {isAdmin ? (
            <>
              <h3 className="text-2xl font-bold mb-8">Admin Panel</h3>
              <nav className="flex flex-col gap-2">
                <NavLink to="/dashboard/manageClasses" className={linkClass}>
                  <FaBook /> Manage Classes
                </NavLink>
                <NavLink to="/dashboard/manageUsers" className={linkClass}>
                  <FaUsers /> Manage Users
                </NavLink>
              </nav>
            </>
          ) : isInstructor ? (
            <>
              <h3 className="text-2xl font-bold mb-8">Instructor Panel</h3>
              <nav className="flex flex-col gap-2">
                <NavLink to="/dashboard/addClass" className={linkClass}>
                  <FaBookMedical /> Add a Class
                </NavLink>
                <NavLink to="/dashboard/myClasses" className={linkClass}>
                  <FaBook /> My Classes
                </NavLink>
              </nav>
            </>
          ) : (
            <>
              <h3 className="text-2xl font-bold mb-8">Student&apos;s Panel</h3>
              <nav className="flex flex-col gap-2">
                <NavLink to="/dashboard/mySelectedClass" className={linkClass}>
                  <FaBook /> Selected Classes
                </NavLink>
                <NavLink to="/dashboard/myEnrolledClass" className={linkClass}>
                  <FaBookMedical /> Enrolled Classes
                </NavLink>
                <NavLink to="/dashboard/paymentHistory" className={linkClass}>
                  <FaDollarSign /> Payment History
                </NavLink>
              </nav>
            </>
          )}
        </div>

        <Link
          to="/"
          className="text-lg font-semibold inline-flex gap-2 items-center justify-center px-4 py-2 border border-gray-900 rounded transition hover:bg-black/10 mt-8"
        >
          <TiArrowBackOutline />
          Back to Home
        </Link>
      </aside>
    </div>
  );
};

export default Sidebar;
