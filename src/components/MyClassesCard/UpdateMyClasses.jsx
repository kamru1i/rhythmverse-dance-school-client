import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { TbFidgetSpinner } from "react-icons/tb";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const UpdateMyClasses = () => {
  const { user, loading } = useContext(AuthContext);
  const { id } = useParams();
  const [axiosSecure] = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit } = useForm();

  const { data: currentClass, isPending } = useQuery({
    queryKey: ["myClass", user?.email, id],
    enabled: !loading && !!user?.email && !!id,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/myClasses?email=${encodeURIComponent(user.email)}`
      );
      return res.data.find((item) => item._id === id) || null;
    },
  });

  const onSubmit = async (data) => {
    if (!currentClass?._id) return;
    setIsSubmitting(true);
    try {
      const res = await axiosSecure.patch(`/myClasses/${currentClass._id}`, {
        seats: Number(data.seats),
        price: Number(data.price),
      });
      if (res.data?.modifiedCount >= 0) {
        await queryClient.invalidateQueries({
          queryKey: ["myClasses", user?.email],
        });
        await queryClient.invalidateQueries({ queryKey: ["classes"] });
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Updated successfully",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/dashboard/myClasses");
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Update failed",
        text: err?.response?.data?.message || "Please verify your values.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex items-center min-h-[60vh] justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!currentClass) {
    return (
      <div className="mt-10 alert alert-warning max-w-xl mx-auto">
        <span>Class not found or you do not have permission to edit it.</span>
      </div>
    );
  }

  return (
    <div className="px-2 lg:px-10 pb-24">
      <h2 className="text-2xl font-bold text-center my-6">Update Class</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <label className="text-lg font-semibold flex flex-col gap-2">
          Class Name
          <input
            readOnly
            value={currentClass.title}
            className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full opacity-80"
            type="text"
          />
        </label>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label className="text-lg font-semibold flex flex-col gap-2">
            Instructor Name
            <input
              readOnly
              value={user?.displayName || ""}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full opacity-80"
              type="text"
            />
          </label>

          <label className="text-lg font-semibold flex flex-col gap-2">
            Instructor Email
            <input
              readOnly
              value={user?.email || ""}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full opacity-80"
              type="email"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label className="text-lg font-semibold flex flex-col gap-2">
            Total Seats
            <input
              defaultValue={currentClass.seats}
              {...register("seats", {
                required: true,
                min: Number(currentClass.students) || 1,
                max: 1000,
              })}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="number"
              min={Number(currentClass.students) || 1}
              max="1000"
            />
          </label>

          <label className="text-lg font-semibold flex flex-col gap-2">
            Price ($)
            <input
              defaultValue={currentClass.price}
              {...register("price", { required: true, min: 0 })}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="number"
              min="0"
              step="0.01"
            />
          </label>
        </div>

        <div>
          <button
            disabled={isSubmitting}
            className="px-6 py-3 bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] text-lg font-semibold rounded-full cursor-pointer transition"
            type="submit"
          >
            {isSubmitting ? (
              <TbFidgetSpinner className="m-auto animate-spin" size={24} />
            ) : (
              "Update"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateMyClasses;
