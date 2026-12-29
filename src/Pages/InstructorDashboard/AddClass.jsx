import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { TbFidgetSpinner } from "react-icons/tb";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const imageHostingToken = import.meta.env.VITE_Image_Upload_Token;

const AddClass = () => {
  const { user } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    if (!imageHostingToken) {
      Swal.fire({
        icon: "warning",
        title: "Image upload not configured",
        text: "VITE_Image_Upload_Token is missing in environment configuration.",
      });
      return;
    }

    const file = data.image?.[0];
    if (!file) {
      Swal.fire({
        icon: "error",
        title: "Please select a class image",
      });
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const uploadRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${imageHostingToken}`,
        {
          method: "POST",
          body: formData,
        }
      );
      const imageData = await uploadRes.json();

      if (!uploadRes.ok || !imageData?.success || !imageData?.data?.display_url) {
        throw new Error(imageData?.error?.message || "Image upload failed");
      }

      const classData = {
        title: data.title.trim(),
        image: imageData.data.display_url,
        seats: Number(data.seats),
        price: Number(data.price),
        details: data.details.trim(),
        instructor: {
          name: user?.displayName || data.name,
          email: user?.email,
          image: user?.photoURL || "",
        },
      };

      const res = await axiosSecure.post("/classes", classData);
      if (res.data?.insertedId) {
        reset();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Class submitted for approval",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Could not add class",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Please verify your input and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="px-2 lg:px-10 pb-24">
      <h2 className="text-2xl font-bold text-center mt-6">Add A Class</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label className="text-lg font-semibold flex flex-col gap-2">
            Class Name
            <input
              {...register("title", { required: true, minLength: 2 })}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="text"
              placeholder="class name"
            />
          </label>

          <label className="text-lg font-semibold flex flex-col gap-2">
            Add Image
            <input
              {...register("image", { required: true })}
              className="file-input file-input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="file"
              accept="image/*"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label className="text-lg font-semibold flex flex-col gap-2">
            Instructor Name
            <input
              readOnly
              value={user?.displayName || ""}
              {...register("name")}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full opacity-80"
              type="text"
            />
          </label>

          <label className="text-lg font-semibold flex flex-col gap-2">
            Instructor Email
            <input
              readOnly
              value={user?.email || ""}
              {...register("email")}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full opacity-80"
              type="email"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label className="text-lg font-semibold flex flex-col gap-2">
            Available Seats
            <input
              {...register("seats", { required: true, min: 1, max: 1000 })}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="number"
              min="1"
              max="1000"
              placeholder="available seats"
            />
          </label>

          <label className="text-lg font-semibold flex flex-col gap-2">
            Price ($)
            <input
              {...register("price", { required: true, min: 0 })}
              className="input input-bordered border-2 border-[#FDD8D6] rounded-full w-full"
              type="number"
              min="0"
              step="0.01"
              placeholder="price"
            />
          </label>
        </div>

        <label className="text-lg font-semibold flex flex-col gap-2">
          Class Details
          <textarea
            className="textarea textarea-bordered border-2 border-[#FDD8D6] rounded w-full"
            {...register("details", { required: true, minLength: 10 })}
            rows="5"
            placeholder="Describe the dance style, level, and what students will learn..."
          />
        </label>

        <div>
          <button
            disabled={isLoading}
            className="px-6 py-3 bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] text-lg font-semibold rounded-full cursor-pointer transition"
            type="submit"
          >
            {isLoading ? (
              <TbFidgetSpinner className="m-auto animate-spin" size={24} />
            ) : (
              "Submit"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddClass;
