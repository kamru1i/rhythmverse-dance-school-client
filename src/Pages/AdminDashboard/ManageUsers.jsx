import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import ManageUsersCard from "../../components/ManageUsersCard/ManageUsersCard";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../provider/AuthProvider";

const ManageUsers = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);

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

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mt-6">Manage Users</h2>

      {isPending ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <div className="overflow-x-auto mt-10">
          <table className="table table-zebra text-base">
            <thead>
              <tr className="text-base">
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
              {allUsers.map((u, index) => (
                <ManageUsersCard
                  key={u._id}
                  user={u}
                  index={index}
                  refetch={refetch}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
