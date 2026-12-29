import { useContext, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaSearch } from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../provider/AuthProvider";
import ManageClassesCard from "../../components/ManageClassesCard/ManageClassesCard";
import { TableSkeletonRows } from "../../components/Skeletons/Skeletons";

const ManageClasses = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const {
    data: myClasses = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["manageClasses", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const [pendingRes, updatedRes] = await Promise.all([
        axiosSecure.get("/manageClasses"),
        axiosSecure.get("/updatedClasses"),
      ]);
      return [...pendingRes.data, ...updatedRes.data];
    },
  });

  const filteredClasses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return myClasses.filter((cls) => {
      const matchesStatus =
        statusFilter === "All" || cls.status === statusFilter;
      const matchesQuery =
        !q ||
        String(cls.title || "").toLowerCase().includes(q) ||
        String(cls.instructor?.name || "").toLowerCase().includes(q) ||
        String(cls.instructor?.email || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [myClasses, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Moderation Queue
        </p>
        <h1 className="font-display text-3xl font-bold mt-1">Manage Classes</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <label className="input input-bordered flex items-center gap-2 w-full sm:max-w-md">
          <FaSearch className="opacity-50" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by class or instructor..."
            className="grow"
          />
        </label>
        <select
          aria-label="Filter by approval status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="select select-bordered w-full sm:w-48"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Denied">Denied</option>
        </select>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm p-4">
        {isPending ? (
          <TableSkeletonRows rows={6} cols={7} />
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra text-sm lg:text-base">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Instructor</th>
                  <th>Instructor Email</th>
                  <th>Seats</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredClasses.map((singleClass, index) => (
                  <ManageClassesCard
                    key={singleClass._id}
                    singleClass={singleClass}
                    index={index}
                    refetch={refetch}
                  />
                ))}
              </tbody>
            </table>
            {filteredClasses.length === 0 && (
              <p className="text-center py-10 opacity-70">
                No classes match the selected filter.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageClasses;
