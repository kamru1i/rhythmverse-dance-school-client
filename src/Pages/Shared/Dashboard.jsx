import { Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { GrMenu } from "react-icons/gr";
import Container from "../../components/Container/Container";
import Sidebar from "./Sidebar";

const Dashboard = () => {
  return (
    <>
      <Helmet>
        <title>RhythmVerse | Dashboard</title>
      </Helmet>
      <div className="drawer lg:drawer-open min-h-screen bg-base-100 text-base-content">
        <input
          id="dashboard-drawer"
          type="checkbox"
          className="drawer-toggle"
        />
        <div className="drawer-content flex flex-col">
          <div className="flex items-center gap-3 p-4 lg:hidden border-b border-base-300">
            <label
              htmlFor="dashboard-drawer"
              aria-label="Open dashboard menu"
              className="btn btn-ghost btn-square"
            >
              <GrMenu size={24} />
            </label>
            <span className="font-bold text-lg">Dashboard</span>
          </div>
          <Container>
            <div className="pb-12">
              <Outlet />
            </div>
          </Container>
        </div>
        <Sidebar />
      </div>
    </>
  );
};

export default Dashboard;
