import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import PaymentHistoryCard from "../../components/PaymentHistoryCard/PaymentHistoryCard";
import { AuthContext } from "../../provider/AuthProvider";

const PaymentHistory = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);

  const { data: paymentInfo = [], isPending } = useQuery({
    queryKey: ["paymentInfo", user?.email],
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
      <h2 className="text-2xl font-bold text-center mt-6">Payment History</h2>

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
                <th>Course Name</th>
                <th>Email</th>
                <th>Price</th>
                <th>Payment Date</th>
                <th>Transaction ID</th>
              </tr>
            </thead>
            <tbody>
              {paymentInfo.map((payment, index) => (
                <PaymentHistoryCard
                  key={payment._id}
                  payment={payment}
                  index={index}
                />
              ))}
            </tbody>
          </table>
          {paymentInfo.length === 0 && (
            <p className="text-center py-10 opacity-70">
              No payment records yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
