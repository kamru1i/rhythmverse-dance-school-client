import { useContext, useEffect, useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CheckoutForm = ({ selectedClass, price }) => {
  const [axiosSecure] = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const stripe = useStripe();
  const elements = useElements();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [clientSecret, setClientSecret] = useState("");
  const [cardError, setCardError] = useState("");
  const [paymentLoading, setPaymentLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (price > 0 && selectedClass?._id) {
      axiosSecure
        .post("/create-payment-intent", {
          selectedClassId: selectedClass._id,
          price,
        })
        .then((res) => {
          if (active) {
            setClientSecret(res.data?.clientSecret || "");
          }
        })
        .catch((err) => {
          if (active) {
            setCardError(
              err?.response?.data?.message ||
                "Unable to initialize payment intent."
            );
          }
        });
    }
    return () => {
      active = false;
    };
  }, [price, selectedClass?._id, axiosSecure]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements || !clientSecret) {
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      return;
    }

    setCardError("");
    setPaymentLoading(true);

    try {
      const { error: pmError } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (pmError) {
        setCardError(pmError.message || "Invalid card details");
        return;
      }

      const { paymentIntent, error: confirmError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card,
            billing_details: {
              email: user?.email || "unknown@example.com",
              name: user?.displayName || "Anonymous",
            },
          },
        });

      if (confirmError) {
        setCardError(confirmError.message || "Payment confirmation failed");
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        const payment = {
          transactionId: paymentIntent.id,
          price,
          name: selectedClass.name,
          classId: selectedClass.classId,
          selectedClassId: selectedClass._id,
          image: selectedClass.image,
          date: new Intl.DateTimeFormat("en-US", {
            dateStyle: "long",
            timeStyle: "short",
          }).format(new Date()),
        };

        const res = await axiosSecure.post("/payments", payment);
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
            title: "Payment completed successfully",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate("/dashboard/myEnrolledClass");
        }
      }
    } catch (err) {
      setCardError(
        err?.response?.data?.message ||
          err?.message ||
          "Payment failed. Please try again."
      );
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="border border-base-300 bg-white p-4 rounded-lg mt-10 mb-6">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
                invalid: {
                  color: "#9e2146",
                },
              },
            }}
          />
        </div>
        <div className="text-center">
          <button
            className="px-8 py-2.5 bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] disabled:opacity-50 cursor-pointer text-base lg:text-lg font-medium uppercase transition rounded"
            type="submit"
            disabled={!stripe || !clientSecret || paymentLoading}
          >
            {paymentLoading ? "Processing..." : `Pay $${price.toFixed(2)}`}
          </button>
        </div>
      </form>

      {cardError && (
        <p className="text-center text-base text-error font-medium mt-6">
          {cardError}
        </p>
      )}
    </div>
  );
};

export default CheckoutForm;
