import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  FaDollarSign,
  FaUsers,
  FaBookOpen,
  FaChartLine,
} from "react-icons/fa";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { ChartSkeleton } from "../../components/Skeletons/Skeletons";

const PIE_COLORS = ["#059669", "#d97706", "#dc2626", "#be185d"];

const AdminOverview = () => {
  const { user, loading } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();

  const { data: analytics, isPending } = useQuery({
    queryKey: ["adminAnalytics", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get("/analytics/admin");
      return res.data;
    },
  });

  if (isPending) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-3xl font-bold">Admin Analytics</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="skeleton h-28 rounded-2xl" />
          ))}
        </div>
        <ChartSkeleton />
      </div>
    );
  }

  const kpis = analytics?.kpis || {};
  const revenueByCategory = analytics?.revenueByCategory || [];
  const statusBreakdown = analytics?.statusBreakdown || [];
  const recentPayments = analytics?.recentPayments || [];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Academy Performance
        </p>
        <h1 className="font-display text-3xl lg:text-4xl font-bold mt-1">
          Admin Overview
        </h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              Recorded Revenue
            </span>
            <FaDollarSign className="text-primary" size={18} />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            ${(kpis.totalRevenue || 0).toLocaleString()}
          </p>
          <p className="text-xs opacity-65 mt-1">
            {kpis.totalPayments || 0} completed transactions
          </p>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              Total Enrollments
            </span>
            <FaBookOpen className="text-primary" size={18} />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            {(kpis.totalEnrollments || 0).toLocaleString()}
          </p>
          <p className="text-xs opacity-65 mt-1">
            {kpis.approvedClasses || 0} live · {kpis.pendingClasses || 0} pending
          </p>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              Community Users
            </span>
            <FaUsers className="text-primary" size={18} />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            {kpis.totalUsers || 0}
          </p>
          <p className="text-xs opacity-65 mt-1">
            {kpis.totalInstructors || 0} instructors · {kpis.totalStudents || 0}{" "}
            students
          </p>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase opacity-60">
              Avg Occupancy
            </span>
            <FaChartLine className="text-success" size={18} />
          </div>
          <p className="font-display text-3xl font-extrabold mt-2">
            {kpis.avgOccupancy || 0}%
          </p>
          <progress
            className="progress progress-success w-full mt-2 h-2"
            value={kpis.avgOccupancy || 0}
            max="100"
          />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card bg-base-100 border border-base-300 shadow-sm p-6">
          <h2 className="font-display text-xl font-bold mb-4">
            Projected Revenue by Dance Style
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByCategory}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 11 }}
                  angle={-20}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value) => [
                    `$${Number(value).toLocaleString()}`,
                    "Revenue",
                  ]}
                />
                <Bar dataKey="revenue" fill="#be185d" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
          <h2 className="font-display text-xl font-bold mb-4">
            Class Approval Status
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {statusBreakdown.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={PIE_COLORS[idx % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Payments Table */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
        <h2 className="font-display text-xl font-bold mb-4">
          Recent Transactions
        </h2>
        <div className="overflow-x-auto">
          <table className="table table-zebra text-sm">
            <thead>
              <tr>
                <th>Course</th>
                <th>Student</th>
                <th>Date</th>
                <th>Method</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.map((p) => (
                <tr key={p._id}>
                  <td className="font-semibold">{p.name}</td>
                  <td>{p.email}</td>
                  <td>{p.date}</td>
                  <td className="capitalize">
                    <span className="badge badge-outline badge-xs">
                      {p.paymentMethod || "stripe"}
                    </span>
                  </td>
                  <td className="text-right font-bold">
                    ${Number(p.price).toFixed(2)}
                  </td>
                </tr>
              ))}
              {recentPayments.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center opacity-60 py-6">
                    No payments recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
