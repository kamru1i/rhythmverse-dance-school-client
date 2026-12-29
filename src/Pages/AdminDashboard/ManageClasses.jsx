import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../provider/AuthProvider";
import ManageClassesCard from "../../components/ManageClassesCard/ManageClassesCard";

const ManageClasses = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);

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

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mt-6">Manage Classes</h2>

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
                <th>Instructor</th>
                <th>Instructor Email</th>
                <th>Seats</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myClasses.map((singleClass, index) => (
                <ManageClassesCard
                  key={singleClass._id}
                  singleClass={singleClass}
                  index={index}
                  refetch={refetch}
                />
              ))}
            </tbody>
          </table>
          {myClasses.length === 0 && (
            <p className="text-center py-10 opacity-70">No classes found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageClasses;
