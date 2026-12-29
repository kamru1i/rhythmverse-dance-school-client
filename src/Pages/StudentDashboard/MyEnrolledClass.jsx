import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import MyEnrolledClassCard from "../../components/MyEnrolledClassCard/MyEnrolledClassCard";
import { AuthContext } from "../../provider/AuthProvider";

const MyEnrolledClass = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);

  const { data: enrolledClass = [], isPending } = useQuery({
    queryKey: ["enrolled", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/payment?email=${encodeURIComponent(user.email)}`
      );
      return res.data;
    },
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mt-6">My Enrolled Classes</h2>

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
                <th>Price</th>
                <th>Payment Date</th>
                <th>Payment Status</th>
              </tr>
            </thead>
            <tbody>
              {enrolledClass.map((singleClass, index) => (
                <MyEnrolledClassCard
                  key={singleClass._id}
                  singleClass={singleClass}
                  index={index}
                />
              ))}
            </tbody>
          </table>
          {enrolledClass.length === 0 && (
            <p className="text-center py-10 opacity-70">
              You have not enrolled in any classes yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default MyEnrolledClass;
