import { Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { GrMenu } from "react-icons/gr";
import Sidebar from "./Sidebar";

const Dashboard = () => {
  return (
    <>
      <Helmet>
        <title>RhythmVerse | Dashboard</title>
      </Helmet>
      <div className="drawer lg:drawer-open min-h-screen bg-base-200/40 text-base-content">
        <input
          id="dashboard-drawer"
          type="checkbox"
          className="drawer-toggle"
        />
        <div className="drawer-content flex flex-col">
          <div className="flex items-center gap-3 p-4 lg:hidden bg-base-100 border-b border-base-300 sticky top-0 z-30">
            <label
              htmlFor="dashboard-drawer"
              aria-label="Open dashboard menu"
              className="btn btn-ghost btn-square"
            >
              <GrMenu size={22} />
            </label>
            <span className="font-display font-bold text-xl">RhythmVerse</span>
          </div>
          <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
        <Sidebar />
      </div>
    </>
  );
};

export default Dashboard;
