import { useContext, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaSearch } from "react-icons/fa";
import ManageUsersCard from "../../components/ManageUsersCard/ManageUsersCard";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../provider/AuthProvider";
import { TableSkeletonRows } from "../../components/Skeletons/Skeletons";

const ManageUsers = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const {
    data: allUsers = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["allUsers", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allUsers.filter((u) => {
      const matchesRole = roleFilter === "All" || u.role === roleFilter;
      const matchesQuery =
        !q ||
        String(u.name || "").toLowerCase().includes(q) ||
        String(u.email || "").toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [allUsers, search, roleFilter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Role Management
        </p>
        <h1 className="font-display text-3xl font-bold mt-1">Manage Users</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <label className="input input-bordered flex items-center gap-2 w-full sm:max-w-md">
          <FaSearch className="opacity-50" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="grow"
          />
        </label>
        <select
          aria-label="Filter users by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="select select-bordered w-full sm:w-48"
        >
          <option value="All">All Roles</option>
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm p-4">
        {isPending ? (
          <TableSkeletonRows rows={6} cols={6} />
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra text-sm lg:text-base">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Instructor</th>
                  <th>Admin</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u, index) => (
                  <ManageUsersCard
                    key={u._id}
                    user={u}
                    index={index}
                    refetch={refetch}
                  />
                ))}
              </tbody>
            </table>
            {filteredUsers.length === 0 && (
              <p className="text-center py-10 opacity-70">
                No users match your filter.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
