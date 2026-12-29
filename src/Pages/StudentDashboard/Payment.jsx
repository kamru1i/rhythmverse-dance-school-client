import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Swal from "sweetalert2";
import { FaShieldAlt, FaCreditCard } from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import CheckoutForm from "./CheckoutForm";
import ReceiptModal from "../../components/ReceiptModal/ReceiptModal";
import { AuthContext } from "../../provider/AuthProvider";
import {
  DEFAULT_CLASS_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

const stripePublishableKey = import.meta.env.VITE_Payment_Gateway_PK;
const stripePromise = stripePublishableKey
  ? loadStripe(stripePublishableKey)
  : null;

const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);
  const [demoLoading, setDemoLoading] = useState(false);
  const [receiptPayment, setReceiptPayment] = useState(null);

  const {
    data: selectedClass,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["selectedItem", id],
    enabled: !loading && !!user?.email && !!id,
    queryFn: async () => {
      const res = await axiosSecure.get(`/selected/${id}`);
      return res.data;
    },
  });

  if (isPending) {
    return (
      <div className="flex justify-center py-16">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (isError || !selectedClass?._id) {
    return (
      <div className="mt-10 alert alert-error max-w-xl mx-auto">
        <span>Could not load the selected class for payment.</span>
      </div>
    );
  }

  const price = Number(selectedClass.price) || 0;

  const handleDemoCheckout = async () => {
    setDemoLoading(true);
    try {
      const txId = `demo_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const res = await axiosSecure.post("/payments", {
        transactionId: txId,
        price,
        name: selectedClass.name,
        classId: selectedClass.classId,
        selectedClassId: selectedClass._id,
        image: selectedClass.image,
        paymentMethod: "demo",
        date: new Intl.DateTimeFormat("en-US", {
          dateStyle: "long",
          timeStyle: "short",
        }).format(new Date()),
      });

      if (res.data?.insertResult?.insertedId) {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["selected"] }),
          queryClient.invalidateQueries({ queryKey: ["enrolled"] }),
          queryClient.invalidateQueries({ queryKey: ["paymentInfo"] }),
          queryClient.invalidateQueries({ queryKey: ["classes"] }),
        ]);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Sandbox payment completed!",
          showConfirmButton: false,
          timer: 1400,
        });
        setReceiptPayment(res.data.payment);
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Checkout failed",
        text: err?.response?.data?.message || "Please try again.",
      });
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-6 space-y-6">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Secure Studio Checkout
        </p>
        <h1 className="font-display text-3xl lg:text-4xl font-bold mt-1">
          Complete Enrollment
        </h1>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm p-6 flex flex-col sm:flex-row gap-4 items-center">
        <img
          src={selectedClass.image || DEFAULT_CLASS_IMAGE}
          alt={selectedClass.name}
          onError={handleImageError(DEFAULT_CLASS_IMAGE)}
          className="w-28 h-24 object-cover rounded-xl"
        />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold">
            {selectedClass.name}
          </h2>
          <p className="text-sm opacity-70">
            Instructor: {selectedClass.instructor}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs opacity-60 uppercase font-bold">Total Due</p>
          <p className="font-display text-3xl font-extrabold text-primary">
            ${price.toFixed(2)}
          </p>
        </div>
      </div>

      {stripePromise ? (
        <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
          <p className="flex items-center gap-2 text-sm font-semibold mb-2">
            <FaCreditCard className="text-primary" /> Pay securely with Stripe
          </p>
          <Elements stripe={stripePromise}>
            <CheckoutForm selectedClass={selectedClass} price={price} />
          </Elements>
        </div>
      ) : (
        <div className="card bg-base-100 border border-primary/40 shadow-sm p-6 space-y-4 text-center">
          <div className="badge badge-secondary mx-auto font-bold gap-1.5 p-3">
            <FaShieldAlt /> Portfolio Sandbox Checkout Mode
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            A live Stripe publishable key (<code>VITE_Payment_Gateway_PK</code>)
            is not configured for this preview build. Use the Sandbox Checkout
            below to experience the full enrollment, PDF invoice receipt, and
            certificate workflow with zero real charge.
          </p>
          <button
            type="button"
            disabled={demoLoading}
            onClick={handleDemoCheckout}
            className="btn btn-primary rounded-full px-8 mx-auto"
          >
            {demoLoading
              ? "Processing Enrollment..."
              : `Complete Demo Enrollment ($${price.toFixed(2)})`}
          </button>
        </div>
      )}

      <ReceiptModal
        payment={receiptPayment}
        isOpen={Boolean(receiptPayment)}
        onClose={() => {
          setReceiptPayment(null);
          navigate("/dashboard/myEnrolledClass");
        }}
      />
    </div>
  );
};

export default Payment;
