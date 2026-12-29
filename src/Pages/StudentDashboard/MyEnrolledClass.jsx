import { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import MyEnrolledClassCard from "../../components/MyEnrolledClassCard/MyEnrolledClassCard";
import CertificateModal from "../../components/CertificateModal/CertificateModal";
import { AuthContext } from "../../provider/AuthProvider";
import { TableSkeletonRows } from "../../components/Skeletons/Skeletons";

const MyEnrolledClass = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);
  const [activeCert, setActiveCert] = useState(null);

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
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Active Courses
        </p>
        <h1 className="font-display text-3xl font-bold mt-1">
          My Enrolled Classes
        </h1>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm p-4">
        {isPending ? (
          <TableSkeletonRows rows={5} cols={7} />
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra text-sm lg:text-base">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Course</th>
                  <th>Price</th>
                  <th>Enrolled Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrolledClass.map((singleClass, index) => (
                  <MyEnrolledClassCard
                    key={singleClass._id}
                    singleClass={singleClass}
                    index={index}
                    onOpenCertificate={setActiveCert}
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

      <CertificateModal
        enrollment={activeCert}
        studentName={user?.displayName}
        isOpen={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
      />
    </div>
  );
};

export default MyEnrolledClass;
