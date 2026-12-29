import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../provider/AuthProvider";
import useAxiosSecure from "./useAxiosSecure";

const useInstructor = () => {
  const { user, loading } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();

  const { data: isInstructor = false, isPending: isInstructorLoading } =
    useQuery({
      queryKey: ["isInstructor", user?.email],
      enabled: !loading && !!user?.email,
      queryFn: async () => {
        const res = await axiosSecure.get(
          `/users/instructor/${encodeURIComponent(user.email)}`
        );
        return Boolean(res.data?.instructor);
      },
    });

  return [isInstructor, isInstructorLoading];
};

export default useInstructor;
