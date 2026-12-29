import { useContext } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import CheckoutForm from "./CheckoutForm";
import { AuthContext } from "../../provider/AuthProvider";

const stripePublishableKey = import.meta.env.VITE_Payment_Gateway_PK;
const stripePromise = stripePublishableKey
  ? loadStripe(stripePublishableKey)
  : null;

const Payment = () => {
  const { id } = useParams();
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useContext(AuthContext);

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

  if (!stripePromise) {
    return (
      <div className="mt-10 alert alert-warning max-w-xl mx-auto">
        <span>
          Stripe checkout is not configured yet. Please set{" "}
          <code>VITE_Payment_Gateway_PK</code> in the environment configuration.
        </span>
      </div>
    );
  }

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

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold text-center">Make Payment</h2>
      <p className="text-center mt-2 text-lg opacity-80">
        {selectedClass.name} &mdash; <strong>${price.toFixed(2)}</strong>
      </p>

      <Elements stripe={stripePromise}>
        <CheckoutForm selectedClass={selectedClass} price={price} />
      </Elements>
    </div>
  );
};

export default Payment;
