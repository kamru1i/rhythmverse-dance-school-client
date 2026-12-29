import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import MySelectedClassCard from "../../components/MySelectedClassCard/MySelectedClassCard";
import { AuthContext } from "../../provider/AuthProvider";

const MySelectedClass = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);

  const {
    data: selectedClass = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["selected", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/selected?email=${encodeURIComponent(user.email)}`
      );
      return res.data;
    },
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mt-6">My Selected Classes</h2>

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
                <th>Student Email</th>
                <th>Price</th>
                <th>Delete</th>
                <th>Pay</th>
              </tr>
            </thead>
            <tbody>
              {selectedClass.map((singleClass, index) => (
                <MySelectedClassCard
                  key={singleClass._id}
                  singleClass={singleClass}
                  index={index}
                  refetch={refetch}
                />
              ))}
            </tbody>
          </table>
          {selectedClass.length === 0 && (
            <p className="text-center py-10 opacity-70">
              No classes selected yet. Browse classes to get started.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default MySelectedClass;
