import { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import PaymentHistoryCard from "../../components/PaymentHistoryCard/PaymentHistoryCard";
import ReceiptModal from "../../components/ReceiptModal/ReceiptModal";
import { AuthContext } from "../../provider/AuthProvider";
import { TableSkeletonRows } from "../../components/Skeletons/Skeletons";

const PaymentHistory = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);
  const [activeReceipt, setActiveReceipt] = useState(null);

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
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Billing Records
        </p>
        <h1 className="font-display text-3xl font-bold mt-1">
          Payment History
        </h1>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm p-4">
        {isPending ? (
          <TableSkeletonRows rows={5} cols={6} />
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra text-sm lg:text-base">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Course Name</th>
                  <th>Price</th>
                  <th>Payment Date</th>
                  <th>Transaction ID</th>
                  <th>Receipt</th>
                </tr>
              </thead>
              <tbody>
                {paymentInfo.map((payment, index) => (
                  <PaymentHistoryCard
                    key={payment._id}
                    payment={payment}
                    index={index}
                    onOpenReceipt={setActiveReceipt}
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

      <ReceiptModal
        payment={activeReceipt}
        isOpen={Boolean(activeReceipt)}
        onClose={() => setActiveReceipt(null)}
      />
    </div>
  );
};

export default PaymentHistory;
