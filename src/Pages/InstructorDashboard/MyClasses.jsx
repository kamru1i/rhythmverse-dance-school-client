import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import MyClassesCard from "../../components/MyClassesCard/MyClassesCard";

const MyClasses = () => {
  const { user, loading } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();

  const {
    data: myClasses = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["myClasses", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/myClasses?email=${encodeURIComponent(user.email)}`
      );
      return res.data;
    },
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mt-6">My Classes</h2>

      {isPending ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <div className="my-10 flex flex-col gap-y-8">
          {myClasses.map((cls) => (
            <MyClassesCard classes={cls} key={cls._id} refetch={refetch} />
          ))}
          {myClasses.length === 0 && (
            <p className="text-center py-10 opacity-70">
              You have not added any classes yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default MyClasses;
