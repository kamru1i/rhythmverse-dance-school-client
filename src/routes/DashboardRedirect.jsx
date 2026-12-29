import { Navigate } from "react-router-dom";
import useAdmin from "../hooks/useAdmin";
import useInstructor from "../hooks/useInstructor";

const DashboardRedirect = () => {
  const [isAdmin, isAdminLoading] = useAdmin();
  const [isInstructor, isInstructorLoading] = useInstructor();

  if (isAdminLoading || isInstructorLoading) {
    return (
      <div className="flex items-center min-h-[60vh] justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (isAdmin) {
    return <Navigate to="/dashboard/adminOverview" replace />;
  }
  if (isInstructor) {
    return <Navigate to="/dashboard/instructorOverview" replace />;
  }
  return <Navigate to="/dashboard/mySelectedClass" replace />;
};

export default DashboardRedirect;
