import { useContext } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  FaBookOpen,
  FaDollarSign,
  FaPlus,
  FaStar,
  FaUsers,
} from "react-icons/fa";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { ChartSkeleton } from "../../components/Skeletons/Skeletons";

const InstructorOverview = () => {
  const { user, loading } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();

  const { data: analytics, isPending } = useQuery({
    queryKey: ["instructorAnalytics", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get("/analytics/instructor");
      return res.data;
    },
  });

  if (isPending) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-3xl font-bold">
          Instructor Analytics
        </h1>
        <ChartSkeleton />
      </div>
    );
  }

  const kpis = analytics?.kpis || {};
  const classPerformance = analytics?.classPerformance || [];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Faculty Insights
          </p>
          <h1 className="font-display text-3xl lg:text-4xl font-bold mt-1">
            Instructor Overview
          </h1>
        </div>
        <Link to="/dashboard/addClass" className="btn btn-primary rounded-full gap-2">
          <FaPlus /> Add New Class
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              My Classes
            </span>
            <FaBookOpen className="text-primary" />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            {kpis.totalClasses || 0}
          </p>
          <p className="text-xs opacity-65 mt-1">
            {kpis.approvedClasses || 0} approved · {kpis.pendingClasses || 0}{" "}
            pending
          </p>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              Total Students
            </span>
            <FaUsers className="text-primary" />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            {kpis.totalStudents || 0}
          </p>
          <p className="text-xs opacity-65 mt-1">
            {kpis.occupancyRate || 0}% occupancy rate
          </p>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              Estimated Revenue
            </span>
            <FaDollarSign className="text-primary" />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            ${(kpis.estimatedRevenue || 0).toLocaleString()}
          </p>
          <p className="text-xs opacity-65 mt-1">Across all studio classes</p>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              Avg Rating
            </span>
            <FaStar className="text-amber-500" />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            {kpis.avgRating > 0 ? `${kpis.avgRating.toFixed(1)}★` : "New"}
          </p>
          <p className="text-xs opacity-65 mt-1">
            {kpis.reviewCount || 0} student reviews
          </p>
        </div>
      </div>

      {classPerformance.length > 0 ? (
        <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
          <h2 className="font-display text-xl font-bold mb-4">
            Enrolled vs Total Seats by Class
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classPerformance}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="title" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="students"
                  name="Enrolled"
                  fill="#be185d"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="seats"
                  name="Total Seats"
                  fill="#fdd8d6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="card bg-base-100 border border-base-300 p-10 text-center space-y-3">
          <h2 className="font-display text-2xl font-bold">
            Ready to teach your first class?
          </h2>
          <p className="text-sm opacity-75">
            Create a dance class to start accepting student enrollments and
            tracking live analytics.
          </p>
          <Link
            to="/dashboard/addClass"
            className="btn btn-primary btn-sm rounded-full mx-auto"
          >
            Create First Class
          </Link>
        </div>
      )}
    </div>
  );
};

export default InstructorOverview;
